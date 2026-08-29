import Link from "next/link";
import { formatMemory, formatPercent, formatRuntime } from "@/src/shared/lib/format";
import { difficultyClass, difficultyLabel, progressClass, progressLabel } from "@/src/features/problems/lib/difficulty";
import type { ProblemDetail } from "@/src/features/problems/types/problem";

interface ProblemHeaderProps {
  problem: ProblemDetail;
}

export function ProblemHeader({ problem }: ProblemHeaderProps) {
  return (
    <header className="border-b border-line px-4 py-3">
      <div className="flex items-center gap-2 text-[11px] text-ink-faint">
        <Link href="/problems" className="hover:text-ink">
          ~/problems
        </Link>
        <span>/</span>
        <span className="text-ink-dim">{problem.slug}</span>
      </div>

      <h1 className="mt-1 text-[15px] text-ink">
        <span className="text-ink-faint tabular-nums">{problem.id}</span> {problem.title}
      </h1>

      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px]">
        <span className={difficultyClass(problem.difficulty)}>
          {difficultyLabel(problem.difficulty)}
        </span>
        <span className={progressClass(problem.progress)}>{progressLabel(problem.progress)}</span>
        <span className="text-ink-faint">acc {formatPercent(problem.acceptance)}</span>
        <span className="text-ink-faint">time {formatRuntime(problem.timeLimitMs)}</span>
        <span className="text-ink-faint">mem {formatMemory(problem.memoryLimitKb)}</span>
      </div>

      <ul className="mt-2 flex flex-wrap gap-2 text-[11px] text-ink-faint">
        {problem.tags.map((tag) => (
          <li key={tag} className="border border-line px-1.5">
            {tag}
          </li>
        ))}
      </ul>
    </header>
  );
}
