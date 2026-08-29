import { Panel, PanelBody, PanelHeader } from "@/src/ui/Panel";
import { StatusTag } from "@/src/ui/StatusTag";
import type { Tone } from "@/src/shared/types/domain";

interface LegendEntry {
  label: string;
  tone: Tone;
  meaning: string;
}

const VERDICTS: LegendEntry[] = [
  { label: "AC", tone: "green", meaning: "Accepted — every test passed" },
  { label: "WA", tone: "red", meaning: "Wrong answer on at least one test" },
  { label: "TLE", tone: "amber", meaning: "Time limit exceeded" },
  { label: "RE", tone: "red", meaning: "Runtime error" },
  { label: "CE", tone: "red", meaning: "Compilation failed" },
];

const STATES: LegendEntry[] = [
  { label: "RUN", tone: "cyan", meaning: "Service or round currently active" },
  { label: "OK", tone: "green", meaning: "Healthy" },
  { label: "WAIT", tone: "amber", meaning: "Scheduled, not started" },
  { label: "IDLE", tone: "neutral", meaning: "No work queued" },
];

/** Verdict and system codes used across every screen. */
export function StatusLegend() {
  return (
    <Panel>
      <PanelHeader title="Status codes" />
      <PanelBody className="grid gap-6 sm:grid-cols-2">
        <LegendGroup title="Verdicts" entries={VERDICTS} />
        <LegendGroup title="System" entries={STATES} />
      </PanelBody>
    </Panel>
  );
}

function LegendGroup({ title, entries }: { title: string; entries: LegendEntry[] }) {
  return (
    <div>
      <h3 className="text-[11px] tracking-[0.14em] text-ink-faint uppercase">{title}</h3>
      <dl className="mt-2 flex flex-col gap-1.5 text-[12px]">
        {entries.map((entry) => (
          <div key={entry.label} className="flex items-baseline gap-3">
            <dt className="w-14 shrink-0">
              <StatusTag label={entry.label} tone={entry.tone} />
            </dt>
            <dd className="text-ink-dim">{entry.meaning}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
