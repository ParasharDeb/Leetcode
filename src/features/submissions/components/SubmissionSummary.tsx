import Link from "next/link";
import { formatMemory, formatRuntime, formatTimestamp } from "@/src/shared/lib/format";
import { languageLabel } from "@/src/shared/lib/language";
import { verdictCode, verdictLabel, verdictTone } from "@/src/shared/lib/verdict";
import { Panel, PanelBody, PanelHeader } from "@/src/ui/Panel";
import { StatusTag } from "@/src/ui/StatusTag";
import type { SubmissionDetail } from "@/src/features/submissions/types/submission";

interface SubmissionSummaryProps {
  submission: SubmissionDetail;
}

export function SubmissionSummary({ submission }: SubmissionSummaryProps) {
  return (
    <Panel>
      <PanelHeader title="Verdict" meta={submission.id} />
      <PanelBody className="flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <StatusTag label={verdictCode(submission.verdict)} tone={verdictTone(submission.verdict)} />
          <span className="text-[13px] text-ink">{verdictLabel(submission.verdict)}</span>
        </div>

        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-[12px]">
          <dt className="text-ink-faint">problem</dt>
          <dd>
            <Link
              href={`/problems/${submission.problemSlug}`}
              className="text-ink hover:text-term hover:underline"
            >
              {submission.problemTitle}
            </Link>
          </dd>
          <dt className="text-ink-faint">tests</dt>
          <dd className="text-ink-dim tabular-nums">
            {submission.testsPassed} / {submission.testsTotal} passed
          </dd>
          <dt className="text-ink-faint">time</dt>
          <dd className="text-ink-dim tabular-nums">{formatRuntime(submission.runtimeMs)}</dd>
          <dt className="text-ink-faint">memory</dt>
          <dd className="text-ink-dim tabular-nums">{formatMemory(submission.memoryKb)}</dd>
          <dt className="text-ink-faint">language</dt>
          <dd className="text-ink-dim">{languageLabel(submission.language)}</dd>
          <dt className="text-ink-faint">submitted</dt>
          <dd className="text-ink-dim">{formatTimestamp(submission.submittedAt)} UTC</dd>
          {submission.failedCase ? (
            <>
              <dt className="text-ink-faint">failed</dt>
              <dd className="text-term-red">{submission.failedCase}</dd>
            </>
          ) : null}
        </dl>
      </PanelBody>
    </Panel>
  );
}
