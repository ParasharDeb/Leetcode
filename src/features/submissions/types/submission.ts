import type { LanguageId, Verdict } from "@/src/shared/types/domain";

export interface Submission {
  /** Judge submission id, e.g. `s-8421`. */
  id: string;
  username: string;
  problemSlug: string;
  problemId: string;
  problemTitle: string;
  verdict: Verdict;
  language: LanguageId;
  runtimeMs: number | null;
  memoryKb: number | null;
  submittedAt: string;
  testsPassed: number;
  testsTotal: number;
  /** Set when the verdict is not `accepted`. */
  failedCase?: string;
}

export interface SubmissionDetail extends Submission {
  source: string;
  /** Judge log lines, shown as process output. */
  judgeLog: string[];
}
