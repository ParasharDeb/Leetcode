"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useSessionUser } from "@/src/shell/session/SessionProvider";
import { resolvePath } from "@/src/shell/navigation/routes";
import { TerminalInput } from "@/src/shell/terminal/TerminalInput";
import { TerminalOutput } from "@/src/shell/terminal/TerminalOutput";
import { useTerminal } from "@/src/shell/terminal/useTerminal";
import { useTerminalDock } from "@/src/shell/terminal/TerminalDockProvider";
import { KeyHint } from "@/src/ui/KeyHint";

/** The application terminal, docked under the main content area. */
export function TerminalDock() {
  const { isOpen, close } = useTerminalDock();
  const pathname = usePathname();
  const path = resolvePath(pathname);
  const { user } = useSessionUser();
  const { lines, execute, recall, resetRecall } = useTerminal(user);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  if (!isOpen) {
    return null;
  }

  return (
    <section
      aria-label="Terminal"
      className="flex h-[38vh] min-h-[200px] shrink-0 flex-col border-t border-line-strong bg-surface"
    >
      <header className="flex items-center justify-between border-b border-line px-3 py-1">
        <h2 className="text-[11px] tracking-[0.14em] text-ink-dim uppercase">Terminal</h2>
        <div className="flex items-center gap-3">
          <KeyHint keys={["Ctrl", "`"]} />
          <button
            type="button"
            onClick={close}
            className="text-[11px] text-ink-faint hover:text-ink"
          >
            [ CLOSE ]
          </button>
        </div>
      </header>

      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-3 py-2"
      >
        <TerminalOutput lines={lines} user={user.username} host={user.host} />
        <div className="mt-1">
          <TerminalInput
            autoFocus
            user={user.username}
            host={user.host}
            path={path}
            onSubmit={(value) => execute(value, path)}
            onRecall={recall}
            onResetRecall={resetRecall}
          />
        </div>
      </div>
    </section>
  );
}
