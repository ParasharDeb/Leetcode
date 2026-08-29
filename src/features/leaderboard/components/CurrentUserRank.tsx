import { padRank } from "@/src/shared/lib/format";
import { formatDelta } from "@/src/features/leaderboard/lib/ranking";
import type { RankedUser } from "@/src/features/leaderboard/types/ranking";

interface CurrentUserRankProps {
  user: RankedUser;
  /** Total rows in the current scope, for context on the rank. */
  total: number;
  scopeLabel: string;
}

/** Pinned summary so your position is visible without scrolling the table. */
export function CurrentUserRank({ user, total, scopeLabel }: CurrentUserRankProps) {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-1 border border-term/40 bg-term/8 px-3 py-2 text-[12px]">
      <span className="text-[11px] tracking-[0.14em] text-term uppercase">Your rank</span>
      <span className="tabular-nums text-term">
        {padRank(user.rank)}
        <span className="text-ink-faint"> / {total} {scopeLabel}</span>
      </span>
      <span className="text-ink-dim">
        rating <span className="text-ink">{user.rating}</span>
      </span>
      <span className={user.ratingDelta >= 0 ? "text-term" : "text-term-red"}>
        {formatDelta(user.ratingDelta)} last round
      </span>
      <span className="text-ink-dim">
        solved <span className="text-ink">{user.solved}</span>
      </span>
      <span className="text-term-amber">{user.streakDays}d streak</span>
    </div>
  );
}
