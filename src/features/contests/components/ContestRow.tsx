import Link from "next/link";
import { StatusTag } from "@/src/ui/StatusTag";
import { formatLabel, formatWindow, statusLabel } from "@/src/features/contests/lib/schedule";
import type { Contest } from "@/src/features/contests/types/contest";
import type { Tone } from "@/src/shared/types/domain";

const STATUS_TONE: Record<Contest["status"], Tone> = {
  live: "green",
  upcoming: "cyan",
  ended: "neutral",
};

interface ContestRowProps {
  contest: Contest;
}

export function ContestRow({ contest }: ContestRowProps) {
  return (
    <li className="flex flex-col gap-2 px-3 py-2.5 hover:bg-panel sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <StatusTag label={statusLabel(contest.status)} tone={STATUS_TONE[contest.status]} />
          <Link
            href={`/contests/${contest.slug}`}
            className="truncate text-[13px] text-ink hover:text-term hover:underline"
          >
            {contest.name}
          </Link>
        </div>
        <p className="mt-1 text-[11px] text-ink-faint">{formatWindow(contest)}</p>
      </div>

      <dl className="flex shrink-0 flex-wrap items-center gap-x-5 gap-y-1 text-[11px]">
        <div className="flex gap-1">
          <dt className="text-ink-faint">format</dt>
          <dd className="text-ink-dim">{formatLabel(contest.format)}</dd>
        </div>
        <div className="flex gap-1">
          <dt className="text-ink-faint">problems</dt>
          <dd className="tabular-nums text-ink-dim">{contest.problemCount}</dd>
        </div>
        <div className="flex gap-1">
          <dt className="text-ink-faint">entrants</dt>
          <dd className="tabular-nums text-ink-dim">{contest.participants}</dd>
        </div>
        <div className="flex gap-1">
          <dt className="text-ink-faint">entry</dt>
          <dd className={contest.registered ? "text-term" : "text-ink-faint"}>
            {contest.registered ? "registered" : "not registered"}
          </dd>
        </div>
      </dl>
    </li>
  );
}
