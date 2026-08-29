import { Panel, PanelBody, PanelHeader } from "@/src/ui/Panel";
import { ContestCountdown } from "@/src/features/contests/components/ContestCountdown";
import { endsAt, formatLabel, formatWindow } from "@/src/features/contests/lib/schedule";
import type { ContestDetail } from "@/src/features/contests/types/contest";

interface ContestOverviewProps {
  contest: ContestDetail;
}

/** Round briefing: what it is, when it runs, and the rules that apply. */
export function ContestOverview({ contest }: ContestOverviewProps) {
  const countdownTarget = contest.status === "live" ? endsAt(contest).toISOString() : contest.startsAt;

  return (
    <Panel>
      <PanelHeader title="Round briefing" meta={formatLabel(contest.format)} />
      <PanelBody className="flex flex-col gap-4">
        {contest.status !== "ended" ? (
          <ContestCountdown
            target={countdownTarget}
            label={contest.status === "live" ? "ends in" : "starts in"}
          />
        ) : null}

        <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-[12px]">
          <dt className="text-ink-faint">window</dt>
          <dd className="text-ink-dim">{formatWindow(contest)}</dd>
          <dt className="text-ink-faint">rated</dt>
          <dd className={contest.rated ? "text-term" : "text-ink-faint"}>
            {contest.rated ? "yes" : "no"}
          </dd>
          <dt className="text-ink-faint">entrants</dt>
          <dd className="text-ink-dim tabular-nums">{contest.participants}</dd>
        </dl>

        <div className="flex flex-col gap-2 font-sans text-[13px] leading-relaxed text-ink-dim">
          {contest.summary.map((paragraph) => (
            <p key={paragraph.slice(0, 24)}>{paragraph}</p>
          ))}
        </div>

        <div>
          <h3 className="text-[11px] tracking-[0.14em] text-ink-faint uppercase">Rules</h3>
          <ul className="mt-1 flex flex-col gap-1 text-[12px] text-ink-dim">
            {contest.rules.map((rule) => (
              <li key={rule}>
                <span className="text-ink-faint">· </span>
                {rule}
              </li>
            ))}
          </ul>
        </div>
      </PanelBody>
    </Panel>
  );
}
