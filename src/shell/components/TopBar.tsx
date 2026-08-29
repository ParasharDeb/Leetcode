"use client";

import { usePathname } from "next/navigation";
import { BrandMark } from "@/src/shell/components/BrandMark";
import { MobileNav } from "@/src/shell/components/MobileNav";
import { SystemClock } from "@/src/shell/components/SystemClock";
import { TerminalPrompt } from "@/src/shell/components/TerminalPrompt";
import { TerminalToggle } from "@/src/shell/components/TerminalToggle";
import { useSessionUser } from "@/src/shell/session/SessionProvider";
import { resolvePath } from "@/src/shell/navigation/routes";

/** System bar: current working directory, clock, terminal entry point. */
export function TopBar() {
  const pathname = usePathname();
  const path = resolvePath(pathname);
  const { user } = useSessionUser();

  return (
    <header className="relative flex h-10 shrink-0 items-center justify-between gap-3 border-b border-line bg-surface px-3">
      <div className="flex min-w-0 items-center gap-3">
        <BrandMark className="text-[13px] lg:hidden" />
        <div className="hidden min-w-0 truncate text-[12px] sm:block">
          <TerminalPrompt
            user={user.username}
            host={user.host}
            path={path}
          />
        </div>
      </div>

      <div className="flex items-center gap-3 text-[11px]">
        <span className="hidden text-ink-faint md:inline">{user.college}</span>
        <span className="hidden md:inline">
          <SystemClock />
        </span>
        <TerminalToggle />
        <MobileNav />
      </div>
    </header>
  );
}
