/** Domain vocabulary shared by every CodeTerm feature. */

export type Difficulty = "easy" | "medium" | "hard";

/** Judge verdicts, using the platform's short codes. */
export type Verdict =
  | "accepted"
  | "wrong_answer"
  | "time_limit"
  | "runtime_error"
  | "compile_error"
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
