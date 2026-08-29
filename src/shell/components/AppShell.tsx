import type { ReactNode } from "react";
import { Sidebar } from "@/src/shell/components/Sidebar";
import { TopBar } from "@/src/shell/components/TopBar";
import { TerminalDock } from "@/src/shell/terminal/TerminalDock";
import { TerminalDockProvider } from "@/src/shell/terminal/TerminalDockProvider";

/**
 * Application frame. Interactive chrome lives in leaf client components so
 * route content stays a server component.
 */
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <TerminalDockProvider>
      <div className="flex h-dvh overflow-hidden">
        <Sidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <TopBar />
          <main className="flex-1 overflow-y-auto">{children}</main>
          <TerminalDock />
        </div>
      </div>
    </TerminalDockProvider>
  );
}
