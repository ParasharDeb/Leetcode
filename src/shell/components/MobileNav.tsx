"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { SessionCard } from "@/src/shell/components/SessionCard";
import { SidebarNav } from "@/src/shell/components/SidebarNav";
import { useSessionUser } from "@/src/shell/session/SessionProvider";
import { PRIMARY_NAV, SYSTEM_NAV } from "@/src/shell/navigation/routes";

/** Drawer navigation for tablet and phone widths. */
export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const { user } = useSessionUser();

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls="mobile-nav-panel"
        onClick={() => setIsOpen((current) => !current)}
        className="border border-line px-2 py-0.5 text-[11px] text-ink-dim hover:text-ink"
      >
        {isOpen ? "[ CLOSE ]" : "[ MENU ]"}
      </button>

      {isOpen ? (
        <div
          id="mobile-nav-panel"
          className="absolute inset-x-0 top-full z-30 border-b border-line-strong bg-surface pb-2 shadow-lg"
        >
          <SidebarNav
            items={PRIMARY_NAV}
            pathname={pathname}
            onNavigate={() => setIsOpen(false)}
          />
          <SidebarNav
            heading="System"
            items={SYSTEM_NAV}
            pathname={pathname}
            onNavigate={() => setIsOpen(false)}
          />
          <SessionCard user={user} />
        </div>
      ) : null}
    </div>
  );
}
