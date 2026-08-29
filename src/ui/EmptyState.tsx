import type { ReactNode } from "react";

interface EmptyStateProps {
  /** The command that produced nothing, e.g. `ls ~/submissions`. */
  command: string;
  message: string;
  /** Suggested next command, rendered as terminal guidance. */
  hint?: ReactNode;
}

export function EmptyState({ command, message, hint }: EmptyStateProps) {
  return (
    <div className="px-4 py-10 text-[12px]">
      <p className="text-ink-faint">
        <span className="text-term-deep">$ </span>
        {command}
      </p>
      <p className="mt-3 text-ink-dim">{message}</p>
      {hint ? <div className="mt-3 text-ink-faint">{hint}</div> : null}
    </div>
  );
}
