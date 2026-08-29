import { formatMemory, formatRuntime } from "@/src/shared/lib/format";
import { verdictCode, verdictLabel, verdictTone } from "@/src/shared/lib/verdict";
import { StatusTag } from "@/src/ui/StatusTag";
import type { RunOutcome } from "@/src/features/problems/lib/simulateJudge";

interface RunResultProps {
  phase: "idle" | "running";
  outcome: RunOutcome | null;
}

export function RunResult({ phase, outcome }: RunResultProps) {
  if (phase === "running") {
    return (
      <div role="status" className="px-3 py-3 text-[12px] text-ink-faint">
        <p>$ dispatching to judge…</p>
        <p>$ waiting for worker…</p>
      </div>
    );
  }

  if (!outcome) {
    return (
      <div className="px-3 py-3 text-[12px] text-ink-faint">
        <p>No run yet.</p>
        <p className="mt-1">Press run to check the sample tests, or submit for the full set.</p>
      </div>
    );
  }

  return (
    <div className="px-3 py-3 text-[12px]">
      <div className="flex flex-wrap items-center gap-3">
        <StatusTag label={verdictCode(outcome.verdict)} tone={verdictTone(outcome.verdict)} />
        <span className="text-ink">{verdictLabel(outcome.verdict)}</span>
        <span className="text-ink-faint">
          {outcome.passed}/{outcome.total} tests
        </span>
        <span className="text-ink-faint">{formatRuntime(outcome.runtimeMs)}</span>
        <span className="text-ink-faint">{formatMemory(outcome.memoryKb)}</span>
      </div>

      <pre className="mt-3 whitespace-pre-wrap text-ink-dim">
        {outcome.log.map((line) => `$ ${line}`).join("\n")}
      </pre>
    </div>
  );
}
