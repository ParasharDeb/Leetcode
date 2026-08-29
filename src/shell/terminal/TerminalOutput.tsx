import { TerminalPrompt } from "@/src/shell/components/TerminalPrompt";
import type { LineKind, TerminalLine } from "@/src/shell/terminal/types";

const KIND_CLASS: Record<LineKind, string> = {
  command: "text-ink",
  output: "text-ink-dim",
  muted: "text-ink-faint",
  error: "text-term-red",
  success: "text-term",
};

interface TerminalOutputProps {
  lines: TerminalLine[];
  user: string;
  host: string;
}

export function TerminalOutput({ lines, user, host }: TerminalOutputProps) {
  return (
    <div className="flex flex-col gap-px text-[12px] leading-[1.5]">
      {lines.map((line) => {
        if (line.kind === "command") {
          return (
            <p key={line.id} className="text-ink">
              <TerminalPrompt
                user={user}
                host={host}
                path={line.path ?? "~"}
              />{" "}
              {line.text}
            </p>
          );
        }
        return (
          <p key={line.id} className={`whitespace-pre-wrap ${KIND_CLASS[line.kind]}`}>
            {line.text}
          </p>
        );
      })}
    </div>
  );
}
