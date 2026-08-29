import Link from "next/link";
import { PageShell } from "@/src/shell/components/PageShell";
import { EmptyState } from "@/src/ui/EmptyState";
import { Panel, PanelHeader } from "@/src/ui/Panel";

export default function ContestNotFound() {
  return (
    <PageShell>
      <Panel>
        <PanelHeader title="Contest" meta="404" />
        <EmptyState
          command="cat ~/contests/<slug>"
          message="No contest with that identifier."
          hint={
            <Link href="/contests" className="text-term hover:underline">
              cd ~/contests
            </Link>
          }
        />
      </Panel>
    </PageShell>
  );
}
