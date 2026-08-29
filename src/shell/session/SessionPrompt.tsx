"use client";

import { TerminalPrompt } from "@/src/shell/components/TerminalPrompt";
import { useSessionUser } from "@/src/shell/session/SessionProvider";

interface SessionPromptProps {
  /** Working directory shown after the host, e.g. `~/problems`. */
  path: string;
  className?: string;
}

/** A prompt bound to the signed-in user, usable inside server-rendered pages. */
export function SessionPrompt({ path, className }: SessionPromptProps) {
  const { user } = useSessionUser();

  return (
    <TerminalPrompt
      user={user.username}
      host={user.host}
      path={path}
      className={className}
    />
  );
}
