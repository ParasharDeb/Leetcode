import { formatMemory, formatRuntime } from "@/src/shared/lib/format";
import { verdictCode, verdictLabel, verdictTone } from "@/src/shared/lib/verdict";
import { StatusTag } from "@/src/ui/StatusTag";
import type { CaseResult } from "@/src/features/problems/lib/judgeClient";

interface CaseResultListProps {
  cases: CaseResult[];
}

/**
 * Per-case results as they arrive. Hidden cases carry no input or output by
 * the time they reach the browser — the worker strips them before publishing —
 * so this renders a verdict and a cost and nothing more.
 */
export function CaseResultList({ cases }: CaseResultListProps) {
  if (cases.length === 0) {
    return null;
  }

  return (
    <ul className="mt-3 flex flex-col divide-y divide-line border-t border-line">
      {cases.map((result) => (
        <li key={result.ordinal} className="py-2 text-[12px]">
          <div className="flex flex-wrap items-center gap-2">
            <StatusTag label={verdictCode(result.verdict)} tone={verdictTone(result.verdict)} />
            <span className="text-ink-faint">test {result.ordinal + 1}</span>
            {result.isSample ? null : <span className="text-[11px] text-ink-faint">hidden</span>}
            <span className="text-ink-faint">{formatRuntime(result.timeMs)}</span>
            <span className="text-ink-faint">{formatMemory(result.memoryKb)}</span>
            {result.verdict === "accepted" ? null : (
              <span className="text-ink-dim">{verdictLabel(result.verdict)}</span>
            )}
          </div>

          {result.reason ? (
            <p className="mt-1 text-[11px] text-ink-faint">{result.reason}</p>
          ) : null}

          {result.isSample && result.verdict !== "accepted" ? (
            <dl className="mt-1 grid grid-cols-[auto_1fr] gap-x-3">
              <dt className="text-ink-faint">in</dt>
              <dd className="whitespace-pre-wrap break-words text-ink-dim">{result.input}</dd>
              <dt className="text-ink-faint">exp</dt>
              <dd className="whitespace-pre-wrap break-words text-ink-dim">{result.expected}</dd>
              <dt className="text-ink-faint">got</dt>
              <dd className="whitespace-pre-wrap break-words text-ink-dim">{result.stdout}</dd>
              {result.stderr ? (
                <>
                  <dt className="text-ink-faint">err</dt>
                  <dd className="whitespace-pre-wrap break-words text-ink-dim">{result.stderr}</dd>
                </>
              ) : null}
            </dl>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
