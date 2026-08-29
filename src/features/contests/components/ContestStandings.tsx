import Link from "next/link";
import { cn } from "@/src/shared/lib/cn";
import { padRank } from "@/src/shared/lib/format";
import { EmptyState } from "@/src/ui/EmptyState";
import { Panel, PanelHeader } from "@/src/ui/Panel";
import type { ContestStanding } from "@/src/features/contests/types/contest";

interface ContestStandingsProps {
  standings: ContestStanding[];
  currentUsername: string;
  /** ICPC rounds rank on penalty; points rounds rank on score. */
  showScore: boolean;
}

export function ContestStandings({ standings, currentUsername, showScore }: ContestStandingsProps) {
  return (
    <Panel>
      <PanelHeader title="Standings" meta={standings.length > 0 ? `top ${standings.length}` : "pending"} />
      {standings.length === 0 ? (
        <EmptyState
          command="cat standings.txt"
          message="Standings open when the round starts."
        />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[420px] border-collapse text-[12px]">
            <thead>
              <tr className="border-b border-line-strong text-[11px] tracking-[0.14em] text-ink-faint uppercase">
                <th scope="col" className="px-3 py-1.5 text-left font-normal">Rank</th>
                <th scope="col" className="px-3 py-1.5 text-left font-normal">User</th>
                <th scope="col" className="px-3 py-1.5 text-right font-normal">Solved</th>
                <th scope="col" className="px-3 py-1.5 text-right font-normal">Penalty</th>
                {showScore ? (
                  <th scope="col" className="px-3 py-1.5 text-right font-normal">Score</th>
                ) : null}
              </tr>
            </thead>
            <tbody>
              {standings.map((row) => {
                const isCurrentUser = row.username === currentUsername;
                return (
                  <tr
                    key={row.username}
                    className={cn(
                      "border-b border-line/70 last:border-b-0",
                      isCurrentUser ? "bg-term/8" : "hover:bg-panel",
                    )}
                  >
                    <td className="px-3 py-1.5 tabular-nums text-ink-faint">{padRank(row.rank)}</td>
                    <td className="px-3 py-1.5">
                      <Link
                        href={`/profile/${row.username}`}
                        className={cn("hover:underline", isCurrentUser ? "text-term" : "text-ink hover:text-term")}
                      >
                        {row.username}
                      </Link>
                      {isCurrentUser ? <span className="ml-2 text-[11px] text-term">← you</span> : null}
                    </td>
                    <td className="px-3 py-1.5 text-right tabular-nums text-ink">{row.solved}</td>
                    <td className="px-3 py-1.5 text-right tabular-nums text-ink-dim">
                      {row.penaltyMinutes}m
                    </td>
                    {showScore ? (
                      <td className="px-3 py-1.5 text-right tabular-nums text-ink">{row.score}</td>
                    ) : null}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </Panel>
  );
}
