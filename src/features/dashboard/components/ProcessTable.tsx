import { Panel, PanelHeader } from "@/src/ui/Panel";
import { StatusTag } from "@/src/ui/StatusTag";
import { PROCESSES, type JudgeProcess } from "@/src/features/dashboard/data/processes";
import type { Tone } from "@/src/shared/types/domain";

const STATE_TONE: Record<JudgeProcess["state"], Tone> = {
  RUN: "cyan",
  OK: "green",
  IDLE: "neutral",
  WAIT: "amber",
};

/** The judge cluster as a process table — the dashboard's system console. */
export function ProcessTable() {
  return (
    <Panel>
      <PanelHeader title="Processes" meta={`${PROCESSES.length} services`} />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[380px] border-collapse text-[12px]">
          <thead>
            <tr className="border-b border-line-strong text-[11px] tracking-[0.14em] text-ink-faint uppercase">
              <th scope="col" className="px-3 py-1.5 text-left font-normal">Pid</th>
              <th scope="col" className="px-3 py-1.5 text-left font-normal">Process</th>
              <th scope="col" className="px-3 py-1.5 text-left font-normal">State</th>
              <th scope="col" className="px-3 py-1.5 text-right font-normal">Time</th>
            </tr>
          </thead>
          <tbody>
            {PROCESSES.map((process) => (
              <tr key={process.pid} className="border-b border-line/70 last:border-b-0">
                <td className="px-3 py-1.5 align-top tabular-nums text-ink-faint">{process.pid}</td>
                <td className="px-3 py-1.5 align-top">
                  <span className="text-ink">{process.name}</span>
                  <p className="text-[11px] text-ink-faint">{process.detail}</p>
                </td>
                <td className="px-3 py-1.5 align-top">
                  <StatusTag label={process.state} tone={STATE_TONE[process.state]} />
                </td>
                <td className="px-3 py-1.5 text-right align-top tabular-nums text-ink-dim">
                  {process.time}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}
