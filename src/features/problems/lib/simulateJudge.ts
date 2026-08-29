import type { Verdict } from "@/src/shared/types/domain";
import type { TestCase } from "@/src/features/problems/types/problem";

export type RunMode = "run" | "submit";

export interface RunOutcome {
  mode: RunMode;
  verdict: Verdict;
  passed: number;
  total: number;
  runtimeMs: number | null;
  memoryKb: number | null;
  /** Judge console output, rendered as process logs. */
  log: string[];
}

interface SimulationInput {
  mode: RunMode;
  code: string;
  starter: string;
  tests: TestCase[];
  problemId: string;
  /** Number of hidden tests a submission would run. */
  hiddenTests: number;
}

/**
 * Stands in for the judge service, which is not connected yet. It never claims
 * to have executed code: the workspace labels every result as simulated.
 */
export function simulateJudge(input: SimulationInput): RunOutcome {
  const total = input.mode === "run" ? input.tests.length : input.hiddenTests;

  if (isUnchanged(input.code, input.starter)) {
    return {
      mode: input.mode,
      verdict: "compile_error",
      passed: 0,
      total,
      runtimeMs: null,
      memoryKb: null,
      log: [
        "compile solution",
        "error: solution body is empty",
        "hint: implement the function before running",
      ],
    };
  }

  const runtimeMs = estimateRuntime(input.problemId, input.code.length);
  const memoryKb = 8192 + (input.code.length % 64) * 128;

  return {
    mode: input.mode,
    verdict: "accepted",
    passed: total,
    total,
    runtimeMs,
    memoryKb,
    log: [
      `compile ok (${input.mode === "run" ? "sample" : "full"} run)`,
      `tests   ${total}/${total} passed`,
      `time    ${runtimeMs} ms`,
      "note    judge offline — results are simulated",
    ],
  };
}

function isUnchanged(code: string, starter: string): boolean {
  const strip = (value: string) => value.replace(/\s+/g, "");
  return strip(code) === strip(starter) || strip(code).length === 0;
}

/** Stable pseudo-runtime so the same solution always reports the same figure. */
function estimateRuntime(problemId: string, codeLength: number): number {
  const seed = Number(problemId) * 37 + codeLength;
  return 4 + (seed % 96);
}
