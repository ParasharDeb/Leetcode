/** Public API of the problems feature. */
export type { Problem, ProblemDetail, ProblemProgress } from "@/src/features/problems/types/problem";
export { ARCHIVE_SIZE, ARCHIVE_TOTAL, PROBLEMS, PROBLEM_TAGS } from "@/src/features/problems/data/problems";
export {
  archiveSize,
  findProblem,
  findProblemDetail,
  solvedCountByDifficulty,
  suggestedProblems,
} from "@/src/features/problems/lib/archive";
export { difficultyClass, difficultyLabel, progressClass, progressMark } from "@/src/features/problems/lib/difficulty";
