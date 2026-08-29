"use client";

import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { TerminalPrompt } from "@/src/shell/components/TerminalPrompt";
import { commandNames } from "@/src/shell/terminal/commands";

interface TerminalInputProps {
  user: string;
  host: string;
  path: string;
  onSubmit: (value: string) => void;
  /** Returns the previous/next history entry, or null when empty. */
  onRecall: (direction: -1 | 1) => string | null;
  onResetRecall: () => void;
  autoFocus?: boolean;
}

export function TerminalInput({
  user,
  host,
  path,
  onSubmit,
  onRecall,
  onResetRecall,
  autoFocus = false,
}: TerminalInputProps) {
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (autoFocus) {
      inputRef.current?.focus();
    }
  }, [autoFocus]);

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      onSubmit(value);
      setValue("");
      onResetRecall();
      return;
    }

    if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      event.preventDefault();
      const recalled = onRecall(event.key === "ArrowUp" ? -1 : 1);
      if (recalled !== null) {
        setValue(recalled);
      }
      return;
    }

    if (event.key === "Tab") {
      event.preventDefault();
      const match = commandNames().find((name) => name.startsWith(value) && value.length > 0);
      if (match) {
        setValue(match);
      }
    }
  }

  return (
    <div className="flex items-center gap-2 text-[12px]">
      <TerminalPrompt user={user} host={host} path={path} />
      <input
        ref={inputRef}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onKeyDown={handleKeyDown}
        aria-label="Terminal command"
        spellCheck={false}
        autoComplete="off"
        className="min-w-0 flex-1 bg-transparent text-ink outline-none"
      />
    </div>
  );
}
