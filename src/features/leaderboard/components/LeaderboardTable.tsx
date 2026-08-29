import { LeaderboardRow } from "@/src/features/leaderboard/components/LeaderboardRow";
import type { RankedUser } from "@/src/features/leaderboard/types/ranking";

interface LeaderboardTableProps {
  rows: RankedUser[];
  currentUsername: string;
  showCollege: boolean;
}

export function LeaderboardTable({ rows, currentUsername, showCollege }: LeaderboardTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[520px] border-collapse text-[12px]">
        <caption className="sr-only">Ranking</caption>
        <thead>
          <tr className="border-b border-line-strong text-[11px] tracking-[0.14em] text-ink-faint uppercase">
            <th scope="col" className="px-3 py-1.5 text-left font-normal">Rank</th>
            <th scope="col" className="px-3 py-1.5 text-left font-normal">User</th>
            {showCollege ? (
              <th scope="col" className="hidden px-3 py-1.5 text-left font-normal md:table-cell">College</th>
            ) : null}
            <th scope="col" className="hidden px-3 py-1.5 text-left font-normal sm:table-cell">Year</th>
            <th scope="col" className="px-3 py-1.5 text-right font-normal">Rating</th>
            <th scope="col" className="hidden px-3 py-1.5 text-right font-normal sm:table-cell">Δ</th>
            <th scope="col" className="px-3 py-1.5 text-right font-normal">Solved</th>
            <th scope="col" className="hidden px-3 py-1.5 text-right font-normal md:table-cell">Streak</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <LeaderboardRow
              key={row.username}
              user={row}
              isCurrentUser={row.username === currentUsername}
              showCollege={showCollege}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
