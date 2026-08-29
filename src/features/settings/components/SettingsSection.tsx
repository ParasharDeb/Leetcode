import type { ReactNode } from "react";
import { Panel, PanelBody, PanelHeader } from "@/src/ui/Panel";

interface SettingsSectionProps {
  title: string;
  description: string;
  children: ReactNode;
}

export function SettingsSection({ title, description, children }: SettingsSectionProps) {
  return (
    <Panel>
      <PanelHeader title={title} />
      <PanelBody className="flex flex-col gap-4">
        <p className="max-w-xl font-sans text-[12px] text-ink-dim">{description}</p>
        {children}
      </PanelBody>
    </Panel>
  );
}

interface ToggleProps {
  label: string;
  hint: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

/** Checkbox styled as a terminal flag: [x] / [ ]. */
export function SettingToggle({ label, hint, checked, onChange }: ToggleProps) {
  return (
    <label className="flex cursor-pointer items-start gap-3 text-[12px]">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="sr-only peer"
      />
      <span
        aria-hidden
        className="mt-0.5 shrink-0 border border-line-strong px-1 whitespace-nowrap text-ink-faint peer-checked:border-term/50 peer-checked:text-term peer-focus-visible:outline peer-focus-visible:outline-term"
      >
        {checked ? "[x]" : "[ ]"}
      </span>
      <span>
        <span className="text-ink">{label}</span>
        <span className="block text-[11px] text-ink-faint">{hint}</span>
      </span>
    </label>
  );
}
