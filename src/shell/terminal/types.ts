import type { SessionUser } from "@/src/shared/types/domain";

export type LineKind = "command" | "output" | "muted" | "error" | "success";

export interface TerminalLine {
  id: string;
  kind: LineKind;
  text: string;
  /** Working directory captured when the command was typed. */
  path?: string;
}

export interface CommandContext {
  user: SessionUser;
  /** Navigates the application. Terminal commands drive real routing. */
  navigate: (href: string) => void;
  clear: () => void;
}

export interface CommandResult {
  lines: Omit<TerminalLine, "id">[];
}
