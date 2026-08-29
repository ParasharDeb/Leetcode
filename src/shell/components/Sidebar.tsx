"use client";

import { usePathname } from "next/navigation";
import { BrandMark } from "@/src/shell/components/BrandMark";
import { SessionCard } from "@/src/shell/components/SessionCard";
import { SidebarNav } from "@/src/shell/components/SidebarNav";
import { SystemServices } from "@/src/shell/components/SystemServices";
import { useSessionUser } from "@/src/shell/session/SessionProvider";
import { PRIMARY_NAV, SYSTEM_NAV } from "@/src/shell/navigation/routes";

/** Persistent left rail. Hidden below `lg`, where MobileNav takes over. */
export function Sidebar() {
  const pathname = usePathname();
  const { user } = useSessionUser();

  return (
    <aside className="hidden w-56 shrink-0 flex-col border-r border-line bg-surface lg:flex">
      <div className="border-b border-line px-3 py-3">
        <BrandMark />
        <p className="mt-1 text-[10px] tracking-[0.14em] text-ink-faint uppercase">
          college judge
        </p>
      </div>

      <div className="flex-1 overflow-y-auto pt-2">
        <SidebarNav items={PRIMARY_NAV} pathname={pathname} />
        <SidebarNav heading="System" items={SYSTEM_NAV} pathname={pathname} />
        <SystemServices className="mt-4" />
      </div>

      <SessionCard user={user} />
    </aside>
  );
}
