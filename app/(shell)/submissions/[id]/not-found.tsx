import Link from "next/link";
import { PageShell } from "@/src/shell/components/PageShell";
import { EmptyState } from "@/src/ui/EmptyState";
import { Panel, PanelHeader } from "@/src/ui/Panel";

export default function SubmissionNotFound() {
  return (
    <PageShell>
      <Panel>
        <PanelHeader title="Submission" meta="404" />
        <EmptyState
          command="cat ~/submissions/<id>"
          message="No submission with that id, or it has passed the 90-day retention window."
          hint={
            <Link href="/submissions" className="text-term hover:underline">
              cd ~/submissions
            </Link>
          }
        />
      </Panel>
    </PageShell>
  );
}
