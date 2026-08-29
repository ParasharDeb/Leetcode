import Link from "next/link";
import { NOW } from "@/src/shared/lib/clock";
import { formatRelative, formatRuntime } from "@/src/shared/lib/format";
import { verdictCode, verdictTone } from "@/src/shared/lib/verdict";
import { Panel, PanelFooter, PanelHeader } from "@/src/ui/Panel";
import { StatusTag } from "@/src/ui/StatusTag";
import type { Submission } from "@/src/features/submissions";

interface RecentSubmissionsProps {
  submissions: Submission[];
}

export function RecentSubmissions({ submissions }: RecentSubmissionsProps) {
  return (
    <Panel>
      <PanelHeader title="Recent submissions" meta={`last ${submissions.length}`} />
      <ul className="divide-y divide-line">
        {submissions.map((submission) => (
          <li
            key={submission.id}
            className="flex flex-wrap items-center gap-x-3 gap-y-1 px-3 py-1.5 text-[12px] hover:bg-panel"
          >
            <StatusTag label={verdictCode(submission.verdict)} tone={verdictTone(submission.verdict)} />
            <Link
              href={`/problems/${submission.problemSlug}`}
              className="min-w-0 flex-1 truncate text-ink hover:text-term hover:underline"
            >
              {submission.problemTitle}
            </Link>
            <span className="tabular-nums text-ink-faint">{formatRuntime(submission.runtimeMs)}</span>
            <span className="text-ink-faint">{formatRelative(submission.submittedAt, NOW)}</span>
          </li>
        ))}
      </ul>
      <PanelFooter>
        <Link href="/submissions" className="hover:text-ink">
          ls ~/submissions
        </Link>
      </PanelFooter>
    </Panel>
  );
}
