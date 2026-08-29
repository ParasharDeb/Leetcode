import { SUBMISSIONS } from "@/src/features/submissions/data/submissions";
import { SUBMISSION_SOURCES } from "@/src/features/submissions/data/sources";
import { buildJudgeLog } from "@/src/features/submissions/lib/judgeLog";
import type { Submission, SubmissionDetail } from "@/src/features/submissions/types/submission";

export function listSubmissions(): Submission[] {
  return SUBMISSIONS;
}

export function recentSubmissions(limit: number): Submission[] {
  return SUBMISSIONS.slice(0, limit);
}

export function submissionsForProblem(slug: string): Submission[] {
  return SUBMISSIONS.filter((submission) => submission.problemSlug === slug);
}

export function findSubmission(id: string): SubmissionDetail | undefined {
  const submission = SUBMISSIONS.find((entry) => entry.id === id);
  if (!submission) {
    return undefined;
  }
  return {
    ...submission,
    source: SUBMISSION_SOURCES[id] ?? "",
    judgeLog: buildJudgeLog(submission),
  };
}

export function acceptanceRate(): number {
  const accepted = SUBMISSIONS.filter((entry) => entry.verdict === "accepted").length;
  return (accepted / SUBMISSIONS.length) * 100;
}
