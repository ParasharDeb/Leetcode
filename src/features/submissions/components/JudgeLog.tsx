import { Panel, PanelHeader } from "@/src/ui/Panel";

interface JudgeLogProps {
  lines: string[];
}

export function JudgeLog({ lines }: JudgeLogProps) {
  return (
    <Panel>
      <PanelHeader title="Judge log" meta="stdout" />
      <pre className="overflow-x-auto px-3 py-2 text-[12px] whitespace-pre-wrap text-ink-dim">
        {lines.map((line) => `$ ${line}`).join("\n")}
      </pre>
    </Panel>
  );
}
