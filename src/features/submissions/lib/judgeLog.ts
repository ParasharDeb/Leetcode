import { formatMemory, formatRuntime } from "@/src/shared/lib/format";
import { languageLabel } from "@/src/shared/lib/language";
import { verdictLabel } from "@/src/shared/lib/verdict";
import type { Submission } from "@/src/features/submissions/types/submission";

/** Reconstructs the judge's console output for a submission. */
export function buildJudgeLog(submission: Submission): string[] {
  const log = [
    `queued  submission ${submission.id}`,
    `compile ${languageLabel(submission.language)}`,
  ];

  if (submission.verdict === "compile_error") {
    log.push("compile failed — see diagnostics below");
    return log;
  }

  log.push(`run     ${submission.testsPassed}/${submission.testsTotal} tests passed`);

  if (submission.verdict === "accepted") {
    log.push(`time    ${formatRuntime(submission.runtimeMs)}`);
    log.push(`memory  ${formatMemory(submission.memoryKb)}`);
    log.push("verdict Accepted");
    return log;
  }

  if (submission.failedCase) {
    log.push(`failed  ${submission.failedCase}`);
  }
  log.push(`verdict ${verdictLabel(submission.verdict)}`);
  return log;
}
