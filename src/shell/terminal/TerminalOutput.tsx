import { TerminalPrompt } from "@/src/shell/components/TerminalPrompt";
import { CURRENT_USER } from "@/src/shell/data/session";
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
}

export function TerminalOutput({ lines }: TerminalOutputProps) {
  return (
    <div className="flex flex-col gap-px text-[12px] leading-[1.5]">
      {lines.map((line) => {
        if (line.kind === "command") {
          return (
            <p key={line.id} className="text-ink">
              <TerminalPrompt
                user={CURRENT_USER.username}
                host={CURRENT_USER.host}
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
