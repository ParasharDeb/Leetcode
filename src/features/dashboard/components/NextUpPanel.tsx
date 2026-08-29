import Link from "next/link";
import { Panel, PanelHeader } from "@/src/ui/Panel";
import { difficultyClass, difficultyLabel, type Problem } from "@/src/features/problems";

interface NextUpPanelProps {
  problems: Problem[];
}

/** Unsolved problems, easiest first — a concrete next action. */
export function NextUpPanel({ problems }: NextUpPanelProps) {
  return (
    <Panel>
      <PanelHeader title="Next up" meta="unsolved" />
      <ul className="divide-y divide-line">
        {problems.map((problem) => (
          <li
            key={problem.id}
            className="flex items-center justify-between gap-3 px-3 py-1.5 text-[12px] hover:bg-panel"
          >
            <div className="min-w-0">
              <Link
                href={`/problems/${problem.slug}`}
                className="truncate text-ink hover:text-term hover:underline"
              >
                <span className="text-ink-faint tabular-nums">{problem.id}</span> {problem.title}
              </Link>
              <p className="text-[11px] text-ink-faint">{problem.tags.join(" · ")}</p>
            </div>
            <span className={`shrink-0 text-[11px] ${difficultyClass(problem.difficulty)}`}>
              {difficultyLabel(problem.difficulty)}
            </span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
