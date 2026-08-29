import Link from "next/link";
import { PageShell } from "@/src/shell/components/PageShell";
import { EmptyState } from "@/src/ui/EmptyState";
import { Panel, PanelHeader } from "@/src/ui/Panel";

export default function ProfileNotFound() {
  return (
    <PageShell>
      <Panel>
        <PanelHeader title="Profile" meta="404" />
        <EmptyState
          command="id <username>"
          message="No such user on this platform."
          hint={
            <Link href="/leaderboard" className="text-term hover:underline">
              cd ~/leaderboard
            </Link>
          }
        />
      </Panel>
    </PageShell>
  );
}
