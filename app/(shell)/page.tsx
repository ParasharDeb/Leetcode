import { PageShell } from "@/src/shell/components/PageShell";
import { CURRENT_USER } from "@/src/shell/data/session";
import { ActiveContestBanner, liveContest } from "@/src/features/contests";
import { ActivityLog } from "@/src/features/dashboard/components/ActivityLog";
import { CollegeRankPanel } from "@/src/features/dashboard/components/CollegeRankPanel";
import { NextUpPanel } from "@/src/features/dashboard/components/NextUpPanel";
import { ProcessTable } from "@/src/features/dashboard/components/ProcessTable";
import { RecentSubmissions } from "@/src/features/dashboard/components/RecentSubmissions";
import { SessionBanner } from "@/src/features/dashboard/components/SessionBanner";
import { StatStrip } from "@/src/features/dashboard/components/StatStrip";
import { buildMotd } from "@/src/features/dashboard/lib/motd";
import { findRank, getRanking } from "@/src/features/leaderboard";
import { PROBLEMS, suggestedProblems } from "@/src/features/problems";
import { acceptanceRate, recentSubmissions } from "@/src/features/submissions";

export default function DashboardPage() {
  const ranking = getRanking("college", CURRENT_USER.college);
  const me = findRank(ranking, CURRENT_USER.username);
  const live = liveContest();
  const unsolved = PROBLEMS.filter((problem) => problem.progress !== "solved").length;

  return (
    <PageShell>
      <SessionBanner
        user={CURRENT_USER}
        motd={buildMotd(CURRENT_USER, unsolved, live ? live.name : null)}
      />

      <StatStrip
        user={CURRENT_USER}
        acceptance={acceptanceRate()}
        totalUsers={ranking.length}
      />

      {live ? <ActiveContestBanner contest={live} /> : null}

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div className="flex flex-col gap-4">
          <RecentSubmissions submissions={recentSubmissions(5)} />
          <NextUpPanel problems={suggestedProblems(5)} />
        </div>

        <div className="flex flex-col gap-4">
          <ProcessTable />
          <CollegeRankPanel top={ranking.slice(0, 5)} me={me} college={CURRENT_USER.college} />
          <ActivityLog />
        </div>
      </div>
    </PageShell>
  );
}
