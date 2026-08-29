import Link from "next/link";
import { ContestCountdown } from "@/src/features/contests/components/ContestCountdown";
import { endsAt, formatLabel } from "@/src/features/contests/lib/schedule";
import type { Contest } from "@/src/features/contests/types/contest";

interface ActiveContestBannerProps {
  contest: Contest;
}

/** The one place a running contest is allowed to shout. */
export function ActiveContestBanner({ contest }: ActiveContestBannerProps) {
  return (
    <section className="border border-term/40 bg-term/8 px-4 py-3">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-[11px] tracking-[0.14em] text-term uppercase">Round in progress</p>
          <h2 className="mt-1 text-[15px] text-ink">{contest.name}</h2>
          <p className="mt-1 text-[11px] text-ink-faint">
            {formatLabel(contest.format)} · {contest.problemCount} problems · {contest.participants} entrants
          </p>
        </div>

        <div className="flex flex-col items-start gap-2 sm:items-end">
          <ContestCountdown target={endsAt(contest).toISOString()} label="ends in" />
          <Link
            href={`/contests/${contest.slug}`}
            className="border border-term/50 px-3 py-1 text-[12px] text-term transition-colors hover:bg-term/15"
          >
            [ ENTER ROUND ]
          </Link>
        </div>
      </div>
    </section>
  );
}
