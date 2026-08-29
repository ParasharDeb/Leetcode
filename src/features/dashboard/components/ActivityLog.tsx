import { Panel, PanelFooter, PanelHeader } from "@/src/ui/Panel";
import { ACTIVITY_LOG, type ActivityEntry } from "@/src/features/dashboard/data/activity";

const CHANNEL_CLASS: Record<ActivityEntry["channel"], string> = {
  judge: "text-term",
  contest: "text-term-cyan",
  rank: "text-term-amber",
  system: "text-ink-faint",
};

/** A tail of today's session, rendered as log output rather than cards. */
export function ActivityLog() {
  return (
    <Panel>
      <PanelHeader title="Session log" meta="tail -f" />
      <ol className="flex flex-col gap-0.5 px-3 py-2 text-[12px]">
        {ACTIVITY_LOG.map((entry) => (
          <li key={`${entry.time}-${entry.message}`} className="flex gap-2">
            <span className="shrink-0 tabular-nums text-ink-faint">{entry.time}</span>
            <span className={`w-16 shrink-0 ${CHANNEL_CLASS[entry.channel]}`}>{entry.channel}</span>
            <span className="text-ink-dim">{entry.message}</span>
          </li>
        ))}
      </ol>
      <PanelFooter>times in IST · log rotates at midnight</PanelFooter>
    </Panel>
  );
}
