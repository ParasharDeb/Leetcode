import { Panel, PanelHeader } from "@/src/ui/Panel";
import { commandReference } from "@/src/shell/terminal/commands";

/** Generated from the terminal's own command registry. */
export function CommandReference() {
  const commands = commandReference();

  return (
    <Panel>
      <PanelHeader title="Commands" meta={`${commands.length} available`} />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[360px] border-collapse text-[12px]">
          <thead>
            <tr className="border-b border-line-strong text-[11px] tracking-[0.14em] text-ink-faint uppercase">
              <th scope="col" className="px-3 py-1.5 text-left font-normal">Usage</th>
              <th scope="col" className="px-3 py-1.5 text-left font-normal">Description</th>
            </tr>
          </thead>
          <tbody>
            {commands.map((command) => (
              <tr key={command.usage} className="border-b border-line/70 last:border-b-0">
                <td className="px-3 py-1.5 align-top whitespace-nowrap text-term">{command.usage}</td>
                <td className="px-3 py-1.5 align-top text-ink-dim">{command.summary}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}
