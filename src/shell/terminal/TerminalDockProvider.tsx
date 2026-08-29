"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

interface TerminalDockValue {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
}

const TerminalDockContext = createContext<TerminalDockValue | null>(null);

/** Owns the docked terminal's visibility, including the Ctrl+` shortcut. */
export function TerminalDockProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  const value = useMemo<TerminalDockValue>(
    () => ({
      isOpen,
      open: () => setIsOpen(true),
      close: () => setIsOpen(false),
      toggle: () => setIsOpen((current) => !current),
    }),
    [isOpen],
  );

  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    if (event.ctrlKey && event.key === "`") {
      event.preventDefault();
      setIsOpen((current) => !current);
    }
  }, []);

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  return (
    <TerminalDockContext.Provider value={value}>{children}</TerminalDockContext.Provider>
  );
}

export function useTerminalDock(): TerminalDockValue {
  const value = useContext(TerminalDockContext);
  if (!value) {
    throw new Error("useTerminalDock must be used inside TerminalDockProvider");
  }
  return value;
}
