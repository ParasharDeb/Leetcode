import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/src/shell/components/PageShell";
import { CURRENT_USER } from "@/src/shell/data/session";
import { ActivityHeatmap } from "@/src/features/profile/components/ActivityHeatmap";
import { ContestHistory } from "@/src/features/profile/components/ContestHistory";
import { ProfileHeader } from "@/src/features/profile/components/ProfileHeader";
import { ProfileStats } from "@/src/features/profile/components/ProfileStats";
import { SolvedBreakdown } from "@/src/features/profile/components/SolvedBreakdown";
import { activeDays, totalSubmissions } from "@/src/features/profile/lib/activity";
import { buildProfile } from "@/src/features/profile/lib/profile";

interface ProfilePageProps {
  params: Promise<{ username: string }>;
}

export async function generateMetadata({ params }: ProfilePageProps): Promise<Metadata> {
  const { username } = await params;
  return { title: username };
}

export default async function ProfilePage({ params }: ProfilePageProps) {
  const { username } = await params;
  const profile = buildProfile(username);

  if (!profile) {
    notFound();
  }

  return (
    <PageShell>
      <ProfileHeader profile={profile} isCurrentUser={profile.username === CURRENT_USER.username} />

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)]">
        <ProfileStats
          profile={profile}
          activeDays={activeDays(profile.activity)}
          totalSubmissions={totalSubmissions(profile.activity)}
        />
        <SolvedBreakdown breakdown={profile.breakdown} total={profile.solvedTotal} />
        <ActivityHeatmap activity={profile.activity} />
      </div>

      <ContestHistory results={profile.contests} />
    </PageShell>
  );
}
