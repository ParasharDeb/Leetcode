import { DataBar } from "@/src/ui/DataBar";
import { ARCHIVE_SIZE } from "@/src/features/problems/data/problems";
import { difficultyClass } from "@/src/features/problems/lib/difficulty";
import type { Difficulty } from "@/src/shared/types/domain";

interface ArchiveSummaryProps {
  solved: Record<string, { solved: number; indexed: number }>;
}

const ORDER: Difficulty[] = ["easy", "medium", "hard"];

/** Coverage of the archive by difficulty, shown above the problem table. */
export function ArchiveSummary({ solved }: ArchiveSummaryProps) {
  return (
    <dl className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {ORDER.map((difficulty) => {
        const indexed = solved[difficulty].indexed;
        const solvedCount = solved[difficulty].solved;
        return (
          <div key={difficulty} className="border border-line bg-surface px-3 py-2">
            <dt className="flex items-baseline justify-between text-[11px] uppercase tracking-[0.14em]">
              <span className={difficultyClass(difficulty)}>{difficulty}</span>
              <span className="text-ink-faint">{ARCHIVE_SIZE[difficulty]} in archive</span>
            </dt>
            <dd className="mt-1">
              <p className="text-[13px] text-ink tabular-nums">
                <span className="text-ink-faint">solved </span>
                {solvedCount}
                <span className="text-ink-faint"> of {indexed} indexed</span>
              </p>
              <DataBar
                className="mt-2"
                ratio={indexed === 0 ? 0 : solvedCount / indexed}
                tone={difficulty === "easy" ? "green" : difficulty === "medium" ? "amber" : "red"}
              />
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
