import type { Difficulty, LanguageId } from "@/src/shared/types/domain";

/** How the current user stands on a problem. */
export type ProblemProgress = "solved" | "attempted" | "todo";

export interface Problem {
  /** Zero-padded archive id, e.g. `0007`. */
  id: string;
  slug: string;
  title: string;
  difficulty: Difficulty;
  tags: string[];
  /** Acceptance rate as a percentage. */
  acceptance: number;
  progress: ProblemProgress;
}

export interface ProblemExample {
  input: string;
  output: string;
  explanation?: string;
}

export interface ProblemDetail extends Problem {
  /** Statement paragraphs, rendered in order. */
  statement: string[];
  examples: ProblemExample[];
  constraints: string[];
  hints: string[];
  timeLimitMs: number;
  memoryLimitKb: number;
  /** Function signature per language, used to build editor starter code. */
  signatures: Record<LanguageId, string>;
}

export interface TestCase {
  name: string;
  input: string;
  expected: string;
}

/** A prior attempt on this problem, projected from the submissions feature. */
export interface AttemptSummary {
  id: string;
  verdict: import("@/src/shared/types/domain").Verdict;
  language: LanguageId;
  runtimeMs: number | null;
  submittedAt: string;
}
