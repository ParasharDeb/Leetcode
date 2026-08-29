"use client";

import { KeyHint } from "@/src/ui/KeyHint";
import { useTerminalDock } from "@/src/shell/terminal/TerminalDockProvider";

export function TerminalToggle() {
  const { isOpen, toggle } = useTerminalDock();

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={isOpen}
      className="flex items-center gap-2 border border-line px-2 py-0.5 text-[11px] text-ink-dim transition-colors hover:border-line-strong hover:text-ink"
    >
      <span className={isOpen ? "text-term" : undefined}>terminal</span>
      <span className="hidden sm:inline">
        <KeyHint keys={["Ctrl", "`"]} />
      </span>
    </button>
  );
}
