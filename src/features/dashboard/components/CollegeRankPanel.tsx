import Link from "next/link";
import { cn } from "@/src/shared/lib/cn";
import { padRank } from "@/src/shared/lib/format";
import { Panel, PanelFooter, PanelHeader } from "@/src/ui/Panel";
import type { RankedUser } from "@/src/features/leaderboard";

interface CollegeRankPanelProps {
  top: RankedUser[];
  me: RankedUser | undefined;
  college: string;
}

/** Top of the college board plus your own line, nothing more. */
export function CollegeRankPanel({ top, me, college }: CollegeRankPanelProps) {
  const showMe = me !== undefined && !top.some((user) => user.username === me.username);

  return (
    <Panel>
      <PanelHeader title="College rank" meta={college} />
      <ul className="divide-y divide-line">
        {top.map((user) => (
          <RankLine key={user.username} user={user} isCurrentUser={false} />
        ))}
        {showMe ? <RankLine user={me} isCurrentUser /> : null}
      </ul>
      <PanelFooter>
        <Link href="/leaderboard" className="hover:text-ink">
          cd ~/leaderboard
        </Link>
      </PanelFooter>
    </Panel>
  );
}

function RankLine({ user, isCurrentUser }: { user: RankedUser; isCurrentUser: boolean }) {
  return (
    <li
      className={cn(
        "flex items-center gap-3 px-3 py-1.5 text-[12px]",
        isCurrentUser && "bg-term/8 text-term",
      )}
    >
      <span className="tabular-nums text-ink-faint">{padRank(user.rank)}</span>
      <Link
        href={`/profile/${user.username}`}
        className={cn(
          "min-w-0 flex-1 truncate hover:underline",
          isCurrentUser ? "text-term" : "text-ink",
        )}
      >
        {user.username}
      </Link>
      {isCurrentUser ? <span className="text-[11px]">← you</span> : null}
      <span className="tabular-nums text-ink-dim">{user.rating}</span>
    </li>
  );
}
