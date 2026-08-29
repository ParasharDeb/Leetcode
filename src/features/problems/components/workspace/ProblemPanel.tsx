"use client";

import { useState } from "react";
import { SegmentedTabs } from "@/src/ui/SegmentedTabs";
import { ProblemConstraints } from "@/src/features/problems/components/ProblemConstraints";
import { ProblemDescription } from "@/src/features/problems/components/ProblemDescription";
import { ProblemExamples } from "@/src/features/problems/components/ProblemExamples";
import { ProblemHeader } from "@/src/features/problems/components/ProblemHeader";
import { AttemptHistory } from "@/src/features/problems/components/workspace/AttemptHistory";
import type { AttemptSummary, ProblemDetail } from "@/src/features/problems/types/problem";

type PanelTab = "statement" | "attempts";

interface ProblemPanelProps {
  problem: ProblemDetail;
  attempts: AttemptSummary[];
}

export function ProblemPanel({ problem, attempts }: ProblemPanelProps) {
  const [tab, setTab] = useState<PanelTab>("statement");

  return (
    <section className="flex min-h-0 flex-col border-line bg-surface lg:h-full lg:border-r">
      <ProblemHeader problem={problem} />

      <div className="border-b border-line px-4 py-1.5">
        <SegmentedTabs
          label="Problem view"
          value={tab}
          onChange={setTab}
          options={[
            { value: "statement", label: "statement" },
            { value: "attempts", label: "attempts", count: attempts.length },
          ]}
        />
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
        {tab === "statement" ? (
          <div className="flex flex-col gap-6">
            <ProblemDescription statement={problem.statement} />
            <ProblemExamples examples={problem.examples} />
            <ProblemConstraints constraints={problem.constraints} hints={problem.hints} />
          </div>
        ) : (
          <AttemptHistory attempts={attempts} />
        )}
      </div>
    </section>
  );
}
