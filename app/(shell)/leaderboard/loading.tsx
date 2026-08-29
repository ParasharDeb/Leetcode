import { PageHeader, PageShell } from "@/src/shell/components/PageShell";
import { Panel, PanelHeader } from "@/src/ui/Panel";
import { LoadingLog, SkeletonRows } from "@/src/ui/Skeleton";

export default function LeaderboardLoading() {
  return (
    <PageShell>
      <PageHeader title="Leaderboard" />
      <Panel>
        <PanelHeader title="College ranking" meta="loading" />
        <div className="flex flex-col gap-4 p-3">
          <LoadingLog lines={["loading leaderboard…", "fetching rankings…"]} />
          <SkeletonRows rows={10} />
        </div>
      </Panel>
    </PageShell>
  );
}
