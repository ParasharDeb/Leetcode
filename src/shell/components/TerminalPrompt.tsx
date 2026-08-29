import { cn } from "@/src/shared/lib/cn";

interface TerminalPromptProps {
  user: string;
  host: string;
  /** Working directory, e.g. `~/problems`. */
  path: string;
  className?: string;
}

/** The canonical `user@host:~/path$` prompt used everywhere in the app. */
export function TerminalPrompt({ user, host, path, className }: TerminalPromptProps) {
  return (
    <span className={cn("whitespace-nowrap", className)}>
      <span className="text-term">{user}</span>
      <span className="text-ink-faint">@</span>
      <span className="text-term-cyan">{host}</span>
      <span className="text-ink-faint">:</span>
      <span className="text-ink-dim">{path}</span>
      <span className="text-ink-faint">$</span>
    </span>
  );
}
