import type { Metadata } from "next";
import { PageHeader, PageShell } from "@/src/shell/components/PageShell";
import { LeaderboardBoard } from "@/src/features/leaderboard/components/LeaderboardBoard";
import { CURRENT_USER } from "@/src/shell/data/session";

export const metadata: Metadata = {
  title: "Leaderboard",
};

export default function LeaderboardPage() {
  return (
    <PageShell>
      <PageHeader
        title="Leaderboard"
        description="Rating-ordered standings for your college and the wider platform."
      />
      <LeaderboardBoard
        currentUsername={CURRENT_USER.username}
        college={CURRENT_USER.college}
      />
    </PageShell>
  );
}
