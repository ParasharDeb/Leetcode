import { PageHeader, PageShell } from "@/src/shell/components/PageShell";
import { Panel, PanelHeader } from "@/src/ui/Panel";
import { LoadingLog, SkeletonRows } from "@/src/ui/Skeleton";

export default function ProblemsLoading() {
  return (
    <PageShell>
      <PageHeader title="Problems / Archive" />
      <Panel>
        <PanelHeader title="Archive" meta="loading" />
        <div className="flex flex-col gap-4 p-3">
          <LoadingLog lines={["connecting to archive-service…", "fetching problem index…"]} />
          <SkeletonRows rows={8} />
        </div>
      </Panel>
    </PageShell>
  );
}
