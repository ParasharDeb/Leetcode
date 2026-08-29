import Link from "next/link";
import { cn } from "@/src/shared/lib/cn";
import { formatStreak, padRank } from "@/src/shared/lib/format";
import { formatDelta } from "@/src/features/leaderboard/lib/ranking";
import type { RankedUser } from "@/src/features/leaderboard/types/ranking";

interface LeaderboardRowProps {
  user: RankedUser;
  isCurrentUser: boolean;
  /** College is only worth a column on the platform-wide board. */
  showCollege: boolean;
}

export function LeaderboardRow({ user, isCurrentUser, showCollege }: LeaderboardRowProps) {
  return (
    <tr
      className={cn(
        "border-b border-line/70 last:border-b-0",
        isCurrentUser ? "bg-term/8 text-term" : "hover:bg-panel",
      )}
    >
      <td className="px-3 py-1.5 tabular-nums text-ink-faint">{padRank(user.rank)}</td>
      <td className="px-3 py-1.5">
        <Link
          href={`/profile/${user.username}`}
          className={cn("hover:underline", isCurrentUser ? "text-term" : "text-ink hover:text-term")}
        >
          {user.username}
        </Link>
        {isCurrentUser ? <span className="ml-2 text-[11px]">← you</span> : null}
        {showCollege ? (
          <p className="text-[11px] text-ink-faint md:hidden">{user.college}</p>
        ) : null}
      </td>
      {showCollege ? (
        <td className="hidden px-3 py-1.5 text-ink-faint md:table-cell">{user.college}</td>
      ) : null}
      <td className="hidden px-3 py-1.5 text-ink-faint sm:table-cell">{user.year}</td>
      <td className="px-3 py-1.5 text-right tabular-nums text-ink">{user.rating}</td>
      <td
        className={cn(
          "hidden px-3 py-1.5 text-right tabular-nums sm:table-cell",
          user.ratingDelta >= 0 ? "text-term" : "text-term-red",
        )}
      >
        {formatDelta(user.ratingDelta)}
      </td>
      <td className="px-3 py-1.5 text-right tabular-nums text-ink-dim">{user.solved}</td>
      <td className="hidden px-3 py-1.5 text-right tabular-nums text-term-amber md:table-cell">
        {formatStreak(user.streakDays)}
      </td>
    </tr>
  );
}
