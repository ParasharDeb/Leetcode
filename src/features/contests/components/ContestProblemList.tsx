import Link from "next/link";
import { Panel, PanelHeader } from "@/src/ui/Panel";
import { difficultyClass, difficultyLabel } from "@/src/features/problems";
import type { ContestProblem } from "@/src/features/contests/types/contest";

interface ContestProblemListProps {
  problems: ContestProblem[];
  /** Point columns are meaningless in an ICPC round. */
  showPoints: boolean;
}

export function ContestProblemList({ problems, showPoints }: ContestProblemListProps) {
  return (
    <Panel>
      <PanelHeader title="Problems" meta={`${problems.length} in set`} />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[460px] border-collapse text-[12px]">
          <thead>
            <tr className="border-b border-line-strong text-[11px] tracking-[0.14em] text-ink-faint uppercase">
              <th scope="col" className="px-3 py-1.5 text-left font-normal">#</th>
              <th scope="col" className="px-3 py-1.5 text-left font-normal">Title</th>
              <th scope="col" className="px-3 py-1.5 text-left font-normal">Level</th>
              {showPoints ? (
                <th scope="col" className="px-3 py-1.5 text-right font-normal">Points</th>
              ) : null}
              <th scope="col" className="px-3 py-1.5 text-right font-normal">Solved</th>
              <th scope="col" className="px-3 py-1.5 text-right font-normal">You</th>
            </tr>
          </thead>
          <tbody>
            {problems.map((problem) => (
              <tr key={problem.label} className="border-b border-line/70 last:border-b-0 hover:bg-panel">
                <td className="px-3 py-1.5 text-ink-faint">{problem.label}</td>
                <td className="px-3 py-1.5">
                  <Link
                    href={`/problems/${problem.slug}`}
                    className="text-ink hover:text-term hover:underline"
                  >
                    {problem.title}
                  </Link>
                </td>
                <td className={`px-3 py-1.5 ${difficultyClass(problem.difficulty)}`}>
                  {difficultyLabel(problem.difficulty)}
                </td>
                {showPoints ? (
                  <td className="px-3 py-1.5 text-right tabular-nums text-ink-dim">{problem.points}</td>
                ) : null}
                <td className="px-3 py-1.5 text-right tabular-nums text-ink-dim">
                  {problem.solvedCount}
                </td>
                <td className={`px-3 py-1.5 text-right ${problem.solvedByUser ? "text-term" : "text-ink-faint"}`}>
                  {problem.solvedByUser ? "[AC]" : "[--]"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}
