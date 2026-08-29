import type { Difficulty } from "@/src/shared/types/domain";
import type { Problem, ProblemProgress } from "@/src/features/problems/types/problem";

export type DifficultyFilter = Difficulty | "all";
export type ProgressFilter = ProblemProgress | "all";

export interface ProblemQuery {
  search: string;
  difficulty: DifficultyFilter;
  progress: ProgressFilter;
  /** Empty means "any tag". */
  tag: string | null;
}

export const EMPTY_QUERY: ProblemQuery = {
  search: "",
  difficulty: "all",
  progress: "all",
  tag: null,
};

export function filterProblems(problems: Problem[], query: ProblemQuery): Problem[] {
  const search = query.search.trim().toLowerCase();

  return problems.filter((problem) => {
    if (query.difficulty !== "all" && problem.difficulty !== query.difficulty) {
      return false;
    }
    if (query.progress !== "all" && problem.progress !== query.progress) {
      return false;
    }
    if (query.tag && !problem.tags.includes(query.tag)) {
      return false;
    }
    if (!search) {
      return true;
    }
    return (
      problem.title.toLowerCase().includes(search) ||
      problem.id.includes(search) ||
      problem.slug.includes(search)
    );
  });
}

export function isQueryActive(query: ProblemQuery): boolean {
  return (
    query.search.trim() !== "" ||
    query.difficulty !== "all" ||
    query.progress !== "all" ||
    query.tag !== null
  );
}
