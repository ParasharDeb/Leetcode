import type { LanguageId, Verdict } from "@/src/shared/types/domain";

/**
 * Talks to the judge: POST the code, then watch the submission over a socket.
 *
 * The API answers immediately with an id rather than a result — judging a full
 * test set takes seconds, and the interesting part is watching the cases tick
 * over rather than staring at a spinner.
 */

export type RunMode = "run" | "submit";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";
const WS_URL =
  process.env.NEXT_PUBLIC_WS_URL ?? API_URL.replace(/^http/, "ws").replace(/:\d+$/, ":8081");

/** The database speaks PascalCase; the UI has always spoken snake_case. */
const VERDICTS: Record<string, Verdict> = {
  Queued: "pending",
  Running: "pending",
  Accepted: "accepted",
  WrongAnswer: "wrong_answer",
  TimeLimitExceeded: "time_limit",
  MemoryLimitExceeded: "memory_limit",
  OutputLimitExceeded: "output_limit",
  RuntimeError: "runtime_error",
  CompileError: "compile_error",
  InternalError: "internal_error",
  Skipped: "skipped",
};

export function toVerdict(value: string): Verdict {
  return VERDICTS[value] ?? "internal_error";
}

/** One test case, as far as the browser is allowed to know. */
export interface CaseResult {
  ordinal: number;
  /** Hidden cases report a verdict and a cost, and nothing else. */
  isSample: boolean;
  verdict: Verdict;
  timeMs: number | null;
  memoryKb: number | null;
  input?: string;
  expected?: string;
  stdout?: string;
  stderr?: string;
  reason?: string;
}

export interface RunOutcome {
  mode: RunMode;
  verdict: Verdict;
  passed: number;
  total: number;
  runtimeMs: number | null;
  memoryKb: number | null;
  cases: CaseResult[];
  /** Judge console output, rendered as process logs. */
  log: string[];
}

/** The wire shape published by the worker. */
type ProgressEvent =
  | { t: "running"; total: number; executor: string }
  | { t: "compiled"; ok: boolean; output?: string }
  | ({ t: "case" } & Omit<CaseResult, "verdict"> & { verdict: string })
  | { t: "progress"; passed: number; total: number }
  | {
      t: "final";
      verdict: string;
      passed: number;
      total: number;
      maxTimeMs: number | null;
      maxMemoryKb: number | null;
      failedOrdinal?: number;
      compileOutput?: string;
      errorMessage?: string;
    };

export class JudgeError extends Error {}

/**
 * How long to wait for the judge to say anything at all before giving up.
 * A queued submission survives this: the worker retries a submission it could
 * not judge, so the verdict lands in the submission history once the judge box
 * is back. Only the live view gives up.
 */
const SILENCE_TIMEOUT_MS = 60_000;

async function post(path: string, body: unknown): Promise<{ submissionId: string }> {
  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      // The session cookie lives on the API's origin.
      credentials: "include",
      body: JSON.stringify(body),
    });
  } catch {
    // fetch only rejects when the response never arrived: the API is down, or
    // the browser refused it. A credentialed request against a wildcard
    // Allow-Origin lands here too, and looks identical to the API being off.
    throw new JudgeError(
      `Could not reach the API at ${API_URL}. Check that it is running and that ` +
        `its CORS origin matches ${location.origin}.`,
    );
  }

  if (response.status === 401) {
    throw new JudgeError("Sign in to run your solution.");
  }
  if (response.status === 429) {
    const { retryAfterSeconds } = await response.json().catch(() => ({ retryAfterSeconds: 60 }));
    throw new JudgeError(`Too many submissions. Try again in ${retryAfterSeconds}s.`);
  }
  if (!response.ok) {
    throw new JudgeError(`Judge rejected the submission (${response.status}).`);
  }
  return response.json();
}

export interface JudgeRequest {
  mode: RunMode;
  problemSlug: string;
  languageKey: LanguageId;
  code: string;
  customInput?: string;
}

/**
 * Submits, then resolves when the submission reaches a final verdict.
 * `onProgress` fires for every intermediate state so the UI can move.
 */
export async function runSolution(
  request: JudgeRequest,
  onProgress: (outcome: RunOutcome) => void,
  signal?: AbortSignal,
): Promise<RunOutcome> {
  const { mode, ...payload } = request;
  const { submissionId } = await post(mode === "run" ? "/code/run" : "/code/submit", payload);

  const outcome: RunOutcome = {
    mode,
    verdict: "pending",
    passed: 0,
    total: 0,
    runtimeMs: null,
    memoryKb: null,
    cases: [],
    log: ["queued"],
  };
  onProgress({ ...outcome });

  return new Promise<RunOutcome>((resolve, reject) => {
    const socket = new WebSocket(`${WS_URL}/submissions/${submissionId}`);
    let settled = false;
    let watchdog: ReturnType<typeof setTimeout>;

    const finish = (fn: () => void) => {
      if (settled) return;
      settled = true;
      clearTimeout(watchdog);
      socket.close();
      fn();
    };

    const armWatchdog = () => {
      clearTimeout(watchdog);
      watchdog = setTimeout(
        () =>
          finish(() =>
            reject(
              new JudgeError(
                "The judge has not responded in 60s. It is probably offline — your " +
                  "submission stays queued and will be judged when it comes back.",
              ),
            ),
          ),
        SILENCE_TIMEOUT_MS,
      );
    };
    armWatchdog();

    signal?.addEventListener("abort", () => finish(() => reject(signal.reason)), { once: true });

    socket.onmessage = (message) => {
      // Any sign of life resets the clock: a long test set is not a hang.
      armWatchdog();
      let event: ProgressEvent;
      try {
        event = JSON.parse(String(message.data));
      } catch {
        return;
      }

      apply(outcome, event);
      onProgress({ ...outcome, cases: [...outcome.cases] });

      if (event.t === "final") {
        finish(() => resolve({ ...outcome, cases: [...outcome.cases] }));
      }
    };

    socket.onerror = () =>
      finish(() => reject(new JudgeError("Lost the connection to the judge.")));

    socket.onclose = () =>
      finish(() =>
        reject(new JudgeError("The judge closed the connection before returning a verdict.")),
      );
  });
}

function apply(outcome: RunOutcome, event: ProgressEvent): void {
  switch (event.t) {
    case "running":
      outcome.total = event.total;
      outcome.log.push(`dispatched to ${event.executor} · ${event.total} tests`);
      return;

    case "compiled":
      outcome.log.push(event.ok ? "compile ok" : "compile failed");
      return;

    case "case": {
      const result: CaseResult = { ...event, verdict: toVerdict(event.verdict) };
      // A retry can replay a case we already have.
      const at = outcome.cases.findIndex((existing) => existing.ordinal === result.ordinal);
      if (at === -1) outcome.cases.push(result);
      else outcome.cases[at] = result;
      outcome.cases.sort((a, b) => a.ordinal - b.ordinal);
      return;
    }

    case "progress":
      outcome.passed = event.passed;
      outcome.total = event.total;
      return;

    case "final":
      outcome.verdict = toVerdict(event.verdict);
      outcome.passed = event.passed;
      outcome.total = event.total;
      outcome.runtimeMs = event.maxTimeMs;
      outcome.memoryKb = event.maxMemoryKb;
      if (event.compileOutput) outcome.log.push(event.compileOutput.trimEnd());
      if (event.errorMessage) outcome.log.push(`judge error: ${event.errorMessage}`);
      if (event.failedOrdinal !== undefined) {
        outcome.log.push(`failed on test ${event.failedOrdinal + 1}`);
      }
      outcome.log.push(`${event.passed}/${event.total} tests passed`);
      return;
  }
}
