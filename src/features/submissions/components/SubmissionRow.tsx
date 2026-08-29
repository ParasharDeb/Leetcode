import Link from "next/link";
import { formatMemory, formatRuntime, formatTimestamp } from "@/src/shared/lib/format";
import { languageLabel } from "@/src/shared/lib/language";
import { verdictCode, verdictLabel, verdictTone } from "@/src/shared/lib/verdict";
import { StatusTag } from "@/src/ui/StatusTag";
import type { Submission } from "@/src/features/submissions/types/submission";

interface SubmissionRowProps {
  submission: Submission;
}

export function SubmissionRow({ submission }: SubmissionRowProps) {
  return (
    <tr className="border-b border-line/70 last:border-b-0 hover:bg-panel">
      <td className="px-3 py-1.5 align-top">
        <Link href={`/submissions/${submission.id}`} className="text-ink-faint hover:text-term">
          {submission.id}
        </Link>
      </td>
      <td className="px-3 py-1.5 align-top">
        <Link
          href={`/problems/${submission.problemSlug}`}
          className="text-ink hover:text-term hover:underline"
        >
          {submission.problemTitle}
        </Link>
        <p className="mt-0.5 text-[11px] text-ink-faint sm:hidden">
          {languageLabel(submission.language)} · {formatTimestamp(submission.submittedAt)}
        </p>
      </td>
      <td className="px-3 py-1.5 align-top">
        <StatusTag label={verdictCode(submission.verdict)} tone={verdictTone(submission.verdict)} />
        <span className="sr-only">{verdictLabel(submission.verdict)}</span>
      </td>
      <td className="hidden px-3 py-1.5 align-top text-ink-dim sm:table-cell">
        {languageLabel(submission.language)}
      </td>
      <td className="hidden px-3 py-1.5 text-right align-top tabular-nums text-ink-dim md:table-cell">
        {formatRuntime(submission.runtimeMs)}
      </td>
      <td className="hidden px-3 py-1.5 text-right align-top tabular-nums text-ink-dim md:table-cell">
        {formatMemory(submission.memoryKb)}
      </td>
      <td className="hidden px-3 py-1.5 text-right align-top text-ink-faint sm:table-cell">
        {formatTimestamp(submission.submittedAt)}
      </td>
    </tr>
  );
}
