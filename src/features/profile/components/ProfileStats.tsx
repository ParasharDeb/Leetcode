import { Panel, PanelBody, PanelHeader } from "@/src/ui/Panel";
import type { Profile } from "@/src/features/profile/types/profile";

interface ProfileStatsProps {
  profile: Profile;
  /** Days with at least one submission in the last 26 weeks. */
  activeDays: number;
  totalSubmissions: number;
}

export function ProfileStats({ profile, activeDays, totalSubmissions }: ProfileStatsProps) {
  return (
    <Panel>
      <PanelHeader title="Session stats" meta="last 26 weeks" />
      <PanelBody>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-2 text-[12px]">
          <Stat label="solved" value={profile.solvedTotal} />
          <Stat label="submissions" value={totalSubmissions} />
          <Stat label="current streak" value={`${profile.streakDays}d`} accent="text-term-amber" />
          <Stat label="longest streak" value={`${profile.longestStreak}d`} />
          <Stat label="active days" value={activeDays} />
          <Stat label="rated rounds" value={profile.contests.filter((entry) => entry.rank).length} />
        </dl>
      </PanelBody>
    </Panel>
  );
}

function Stat({
  label,
  value,
  accent = "text-ink",
}: {
  label: string;
  value: string | number;
  accent?: string;
}) {
  return (
    <div>
      <dt className="text-[11px] text-ink-faint uppercase tracking-[0.1em]">{label}</dt>
      <dd className={`text-[15px] tabular-nums ${accent}`}>{value}</dd>
    </div>
  );
}
