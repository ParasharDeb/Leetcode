/** Domain vocabulary shared by every CodeTerm feature. */

export type Difficulty = "easy" | "medium" | "hard";

/**
 * Judge verdicts, using the platform's short codes. These mirror the Verdict
 * enum in the database; the mapping between the two lives in
 * `src/features/problems/lib/judgeClient.ts`.
 */
export type Verdict =
  | "accepted"
  | "wrong_answer"
  | "time_limit"
  | "memory_limit"
  | "output_limit"
  | "runtime_error"
  | "compile_error"
  | "internal_error"
  | "skipped"
  | "pending";

export type LanguageId = "cpp" | "python" | "javascript" | "java";

/** Colour intent for statuses. Never the only signal — always paired with text. */
export type Tone = "green" | "cyan" | "amber" | "red" | "neutral";

export interface SessionUser {
  username: string;
  displayName: string;
  email: string;
  college: string;
  host: string;
  rating: number;
  collegeRank: number;
  solved: number;
  streakDays: number;
}
