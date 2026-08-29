import { DataBar } from "@/src/ui/DataBar";
import { Panel, PanelBody, PanelHeader } from "@/src/ui/Panel";
import { difficultyClass } from "@/src/features/problems";
import type { SolvedBreakdown as Breakdown } from "@/src/features/profile/types/profile";
import type { Tone } from "@/src/shared/types/domain";

const TONE: Record<string, Tone> = { easy: "green", medium: "amber", hard: "red" };

interface SolvedBreakdownProps {
  breakdown: Breakdown[];
  total: number;
}

export function SolvedBreakdown({ breakdown, total }: SolvedBreakdownProps) {
  return (
    <Panel>
      <PanelHeader title="Solved" meta={`${total} problems`} />
      <PanelBody className="flex flex-col gap-3">
        {breakdown.map((entry) => (
          <div key={entry.difficulty}>
            <div className="flex items-baseline justify-between text-[12px]">
              <span className={`uppercase tracking-[0.1em] ${difficultyClass(entry.difficulty)}`}>
                {entry.difficulty}
              </span>
              <span className="tabular-nums text-ink-dim">
                {entry.solved}
                <span className="text-ink-faint"> / {entry.total}</span>
              </span>
            </div>
            <DataBar
              className="mt-1"
              ratio={entry.solved / entry.total}
              tone={TONE[entry.difficulty]}
            />
          </div>
        ))}
      </PanelBody>
    </Panel>
  );
}
