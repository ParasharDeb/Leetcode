import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader, PageShell } from "@/src/shell/components/PageShell";
import { ContestOverview } from "@/src/features/contests/components/ContestOverview";
import { ContestProblemList } from "@/src/features/contests/components/ContestProblemList";
import { ContestStandings } from "@/src/features/contests/components/ContestStandings";
import { findContest } from "@/src/features/contests/lib/archive";
import { statusLabel } from "@/src/features/contests/lib/schedule";
import { CURRENT_USER } from "@/src/shell/data/session";
import { StatusTag } from "@/src/ui/StatusTag";

interface ContestPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ContestPageProps): Promise<Metadata> {
  const { slug } = await params;
  const contest = findContest(slug);
  return { title: contest ? contest.name : "Contest not found" };
}

export default async function ContestPage({ params }: ContestPageProps) {
  const { slug } = await params;
  const contest = findContest(slug);

  if (!contest) {
    notFound();
  }

  const isPoints = contest.format === "points";

  return (
    <PageShell>
      <PageHeader
        title={contest.name}
        description={`~/contests/${contest.slug}`}
        actions={
          <StatusTag
            label={statusLabel(contest.status)}
            tone={contest.status === "live" ? "green" : contest.status === "upcoming" ? "cyan" : "neutral"}
          />
        }
      />

      <div className="grid gap-4 lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)]">
        <ContestOverview contest={contest} />
        <div className="flex flex-col gap-4">
          <ContestProblemList problems={contest.problems} showPoints={isPoints} />
          <ContestStandings
            standings={contest.standings}
            currentUsername={CURRENT_USER.username}
            showScore={isPoints}
          />
        </div>
      </div>
    </PageShell>
  );
}
