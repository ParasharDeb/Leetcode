import { Panel, PanelBody, PanelHeader } from "@/src/ui/Panel";
import { KeyHint } from "@/src/ui/KeyHint";

interface Shortcut {
  keys: string[];
  action: string;
}

const SHORTCUTS: Shortcut[] = [
  { keys: ["Ctrl", "`"], action: "open or close the terminal" },
  { keys: ["Up"], action: "previous command in the terminal" },
  { keys: ["Down"], action: "next command in the terminal" },
  { keys: ["Tab"], action: "complete a command name, or indent in the editor" },
  { keys: ["Enter"], action: "run the typed command" },
];

export function ShortcutList() {
  return (
    <Panel>
      <PanelHeader title="Keyboard" />
      <PanelBody>
        <dl className="flex flex-col gap-2 text-[12px]">
          {SHORTCUTS.map((shortcut) => (
            <div key={shortcut.action} className="flex items-baseline gap-3">
              <dt className="w-28 shrink-0">
                <KeyHint keys={shortcut.keys} />
              </dt>
              <dd className="text-ink-dim">{shortcut.action}</dd>
            </div>
          ))}
        </dl>
      </PanelBody>
    </Panel>
  );
}
