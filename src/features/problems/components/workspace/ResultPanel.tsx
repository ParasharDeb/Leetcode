"use client";

import { SegmentedTabs } from "@/src/ui/SegmentedTabs";
import { RunResult } from "@/src/features/problems/components/workspace/RunResult";
import { TestCaseList } from "@/src/features/problems/components/workspace/TestCaseList";
import type { RunOutcome } from "@/src/features/problems/lib/judgeClient";
import type { TestCase } from "@/src/features/problems/types/problem";

export type ResultTab = "tests" | "result";

interface ResultPanelProps {
  tests: TestCase[];
  phase: "idle" | "running";
  outcome: RunOutcome | null;
  error: string | null;
  tab: ResultTab;
  onTabChange: (tab: ResultTab) => void;
}

export function ResultPanel({ tests, phase, outcome, error, tab, onTabChange }: ResultPanelProps) {
  return (
    <section className="flex min-h-0 flex-col border-t border-line-strong bg-surface lg:h-[38%]">
      <div className="flex items-center justify-between gap-2 border-b border-line px-3 py-1.5">
        <SegmentedTabs
          label="Result view"
          value={tab}
          onChange={onTabChange}
          options={[
            { value: "tests", label: "tests", count: tests.length },
            { value: "result", label: "result" },
          ]}
        />
        <span className="hidden text-[11px] text-ink-faint sm:inline">
          {phase === "running" ? "judging…" : "judge0 sandbox"}
        </span>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto">
        {tab === "tests" ? (
          <TestCaseList tests={tests} />
        ) : (
          <RunResult phase={phase} outcome={outcome} error={error} />
        )}
      </div>
    </section>
  );
}
