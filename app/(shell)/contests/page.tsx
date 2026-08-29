import type { Metadata } from "next";
import { PageHeader, PageShell } from "@/src/shell/components/PageShell";
import { ActiveContestBanner } from "@/src/features/contests/components/ActiveContestBanner";
import { ContestList } from "@/src/features/contests/components/ContestList";
import { contestsByStatus, liveContest } from "@/src/features/contests/lib/schedule";

export const metadata: Metadata = {
  title: "Contests",
};

export default function ContestsPage() {
  const live = liveContest();

  return (
    <PageShell>
      <PageHeader
        title="Contests / Schedule"
        description="Rated rounds, campus sprints and practice labs, in the order they run."
      />

      {live ? <ActiveContestBanner contest={live} /> : null}

      <ContestList
        title="Upcoming"
        contests={contestsByStatus("upcoming")}
        emptyMessage="Nothing scheduled. The next weekly round is announced on Mondays."
      />
      <ContestList
        title="Finished"
        contests={contestsByStatus("ended")}
        emptyMessage="No finished rounds yet."
      />
    </PageShell>
  );
}
