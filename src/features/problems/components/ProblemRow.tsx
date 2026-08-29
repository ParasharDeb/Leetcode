import Link from "next/link";
import { formatPercent } from "@/src/shared/lib/format";
import {
  difficultyClass,
  difficultyLabel,
  progressClass,
  progressLabel,
  progressMark,
} from "@/src/features/problems/lib/difficulty";
import type { Problem } from "@/src/features/problems/types/problem";

interface ProblemRowProps {
  problem: Problem;
}

export function ProblemRow({ problem }: ProblemRowProps) {
  return (
    <tr className="border-b border-line/70 last:border-b-0 hover:bg-panel">
      <td className="px-3 py-1.5 align-top text-ink-faint tabular-nums">{problem.id}</td>
      <td className="px-3 py-1.5 align-top">
        <Link
          href={`/problems/${problem.slug}`}
          className="text-ink hover:text-term hover:underline"
        >
          {problem.title}
        </Link>
        <p className="mt-0.5 text-[11px] text-ink-faint md:hidden">
          {problem.tags.join(" · ")}
        </p>
      </td>
      <td className={`px-3 py-1.5 align-top ${difficultyClass(problem.difficulty)}`}>
        {difficultyLabel(problem.difficulty)}
      </td>
      <td className="hidden px-3 py-1.5 align-top text-ink-faint md:table-cell">
        {problem.tags.join(" · ")}
      </td>
      <td className="hidden px-3 py-1.5 text-right align-top text-ink-dim tabular-nums sm:table-cell">
        {formatPercent(problem.acceptance)}
      </td>
      <td className={`px-3 py-1.5 text-right align-top ${progressClass(problem.progress)}`}>
        <span aria-hidden>{progressMark(problem.progress)}</span>
        <span className="sr-only">{progressLabel(problem.progress)}</span>
      </td>
    </tr>
  );
}
