import Link from "next/link";
import { PageShell } from "@/src/shell/components/PageShell";
import { EmptyState } from "@/src/ui/EmptyState";
import { Panel, PanelHeader } from "@/src/ui/Panel";

export default function ProblemNotFound() {
  return (
    <PageShell>
      <Panel>
        <PanelHeader title="Problem" meta="404" />
        <EmptyState
          command="cat ~/problems/<slug>"
          message="No such problem in the archive."
          hint={
            <Link href="/problems" className="text-term hover:underline">
              cd ~/problems
            </Link>
          }
        />
      </Panel>
    </PageShell>
  );
}
