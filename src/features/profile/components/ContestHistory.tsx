import Link from "next/link";
import { EmptyState } from "@/src/ui/EmptyState";
import { Panel, PanelHeader } from "@/src/ui/Panel";
import { formatDelta } from "@/src/features/leaderboard";
import type { ContestResult } from "@/src/features/profile/types/profile";

interface ContestHistoryProps {
  results: ContestResult[];
}

export function ContestHistory({ results }: ContestHistoryProps) {
  const entered = results.filter((result) => result.rank !== null);

  return (
    <Panel>
      <PanelHeader title="Contest history" meta={`${entered.length} rated rounds`} />
      {entered.length === 0 ? (
        <EmptyState
          command="ls ~/contests/history"
          message="No rated rounds yet."
          hint="Register for the next weekly round: cd ~/contests"
        />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[420px] border-collapse text-[12px]">
            <thead>
              <tr className="border-b border-line-strong text-[11px] tracking-[0.14em] text-ink-faint uppercase">
                <th scope="col" className="px-3 py-1.5 text-left font-normal">Date</th>
                <th scope="col" className="px-3 py-1.5 text-left font-normal">Round</th>
                <th scope="col" className="px-3 py-1.5 text-right font-normal">Rank</th>
                <th scope="col" className="px-3 py-1.5 text-right font-normal">Δ</th>
                <th scope="col" className="px-3 py-1.5 text-right font-normal">Rating</th>
              </tr>
            </thead>
            <tbody>
              {entered.map((result) => (
                <tr key={result.slug} className="border-b border-line/70 last:border-b-0 hover:bg-panel">
                  <td className="px-3 py-1.5 text-ink-faint tabular-nums">{result.date}</td>
                  <td className="px-3 py-1.5">
                    <Link
                      href={`/contests/${result.slug}`}
                      className="text-ink hover:text-term hover:underline"
                    >
                      {result.name}
                    </Link>
                  </td>
                  <td className="px-3 py-1.5 text-right tabular-nums text-ink-dim">#{result.rank}</td>
                  <td
                    className={`px-3 py-1.5 text-right tabular-nums ${
                      result.delta >= 0 ? "text-term" : "text-term-red"
                    }`}
                  >
                    {formatDelta(result.delta)}
                  </td>
                  <td className="px-3 py-1.5 text-right tabular-nums text-ink">{result.ratingAfter}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Panel>
  );
}
