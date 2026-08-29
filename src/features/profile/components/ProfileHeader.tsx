import { formatDelta } from "@/src/features/leaderboard";
import type { Profile } from "@/src/features/profile/types/profile";

interface ProfileHeaderProps {
  profile: Profile;
  isCurrentUser: boolean;
}

/** System identity card: who this account is and where it ranks. */
export function ProfileHeader({ profile, isCurrentUser }: ProfileHeaderProps) {
  return (
    <header className="border border-line bg-surface px-4 py-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-[11px] tracking-[0.14em] text-ink-faint uppercase">
            {isCurrentUser ? "your identity" : "user identity"}
          </p>
          <h1 className="mt-1 text-[17px] text-term">{profile.username}</h1>
          <p className="text-[12px] text-ink-dim">{profile.displayName}</p>
          <p className="mt-1 text-[11px] text-ink-faint">
            {profile.college} · {profile.year} · joined {profile.joinedAt}
          </p>
        </div>

        <dl className="grid grid-cols-2 gap-x-8 gap-y-1 text-[12px] sm:text-right">
          <dt className="text-ink-faint">rating</dt>
          <dd className="tabular-nums text-ink">
            {profile.rating}
            <span className={profile.ratingDelta >= 0 ? " text-term" : " text-term-red"}>
              {" "}
              {formatDelta(profile.ratingDelta)}
            </span>
          </dd>
          <dt className="text-ink-faint">peak</dt>
          <dd className="tabular-nums text-ink-dim">{profile.peakRating}</dd>
          <dt className="text-ink-faint">college rank</dt>
          <dd className="tabular-nums text-ink-dim">#{profile.collegeRank}</dd>
          <dt className="text-ink-faint">platform rank</dt>
          <dd className="tabular-nums text-ink-dim">#{profile.platformRank}</dd>
        </dl>
      </div>
    </header>
  );
}
