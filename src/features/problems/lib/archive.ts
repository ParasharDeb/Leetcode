import { PROBLEM_BODIES } from "@/src/features/problems/data/details";
import { ARCHIVE_SIZE, PROBLEMS } from "@/src/features/problems/data/problems";
import type { Problem, ProblemDetail } from "@/src/features/problems/types/problem";

export function findProblem(slug: string): Problem | undefined {
  return PROBLEMS.find((problem) => problem.slug === slug);
}

/** Merges an archive entry with its statement body. */
export function findProblemDetail(slug: string): ProblemDetail | undefined {
  const problem = findProblem(slug);
  const body = PROBLEM_BODIES[slug];
  if (!problem || !body) {
    return undefined;
  }
  return { ...problem, ...body };
}

/** Unsolved problems, easiest first — what the dashboard suggests next. */
export function suggestedProblems(limit: number): Problem[] {
  const order = { easy: 0, medium: 1, hard: 2 };
  return PROBLEMS.filter((problem) => problem.progress !== "solved")
    .sort((a, b) => order[a.difficulty] - order[b.difficulty])
    .slice(0, limit);
}

/** How many indexed problems the user has solved, per difficulty. */
export function solvedCountByDifficulty(): Record<string, { solved: number; indexed: number }> {
  const summary: Record<string, { solved: number; indexed: number }> = {
    easy: { solved: 0, indexed: 0 },
    medium: { solved: 0, indexed: 0 },
    hard: { solved: 0, indexed: 0 },
  };
  for (const problem of PROBLEMS) {
    summary[problem.difficulty].indexed += 1;
    if (problem.progress === "solved") {
      summary[problem.difficulty].solved += 1;
    }
  }
  return summary;
}

export function archiveSize(): typeof ARCHIVE_SIZE {
  return ARCHIVE_SIZE;
}
