"use client";

import { useCallback, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { runCommand } from "@/src/shell/terminal/commands";
import type { TerminalLine } from "@/src/shell/terminal/types";
import type { SessionUser } from "@/src/shared/types/domain";

const BANNER: TerminalLine[] = [
  { id: "banner-0", kind: "muted", text: "CodeTerm shell 0.4.1 — type `help` for commands" },
];

interface TerminalState {
  lines: TerminalLine[];
  history: string[];
  execute: (input: string, path: string) => void;
  recall: (direction: -1 | 1) => string | null;
  resetRecall: () => void;
}

export function useTerminal(user: SessionUser): TerminalState {
  const router = useRouter();
  const [lines, setLines] = useState<TerminalLine[]>(BANNER);
  const [history, setHistory] = useState<string[]>([]);
  const historyCursor = useRef<number | null>(null);
  const lineCounter = useRef(0);

  const nextId = useCallback(() => {
    lineCounter.current += 1;
    return `line-${lineCounter.current}`;
  }, []);

  const execute = useCallback(
    (input: string, path: string) => {
      const trimmed = input.trim();
      const echo: TerminalLine = { id: nextId(), kind: "command", text: trimmed, path };

      if (!trimmed) {
        setLines((current) => [...current, echo]);
        return;
      }

      setHistory((current) => [...current, trimmed]);
      historyCursor.current = null;

      let cleared = false;
      const result = runCommand(trimmed, {
        user,
        navigate: (href) => router.push(href),
        clear: () => {
          cleared = true;
        },
      });

      const produced = result.lines.map((line) => ({ ...line, id: nextId() }));
      setLines((current) => (cleared ? [] : [...current, echo, ...produced]));
    },
    [nextId, router, user],
  );

  /** Walks command history; -1 is older, 1 is newer. */
  const recall = useCallback(
    (direction: -1 | 1) => {
      if (history.length === 0) {
        return null;
      }
      const current = historyCursor.current ?? history.length;
      const next = Math.min(Math.max(current + direction, 0), history.length);
      historyCursor.current = next;
      return next === history.length ? "" : history[next];
    },
    [history],
  );

  const resetRecall = useCallback(() => {
    historyCursor.current = null;
  }, []);

  return { lines, history, execute, recall, resetRecall };
}
