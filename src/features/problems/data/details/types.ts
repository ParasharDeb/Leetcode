import type { Problem, ProblemDetail } from "@/src/features/problems/types/problem";

/** The statement half of a problem, merged with its archive entry at read time. */
export type ProblemBody = Omit<ProblemDetail, keyof Problem>;

export type ProblemBodyMap = Record<string, ProblemBody>;
