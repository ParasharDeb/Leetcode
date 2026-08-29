"use client";

import Link from "next/link";
import { cn } from "@/src/shared/lib/cn";
import { isActiveRoute, type NavItem } from "@/src/shell/navigation/routes";

interface SidebarNavProps {
  /** Section label rendered above the group, e.g. `SYSTEM`. */
  heading?: string;
  items: NavItem[];
  pathname: string;
  onNavigate?: () => void;
}

export function SidebarNav({ heading, items, pathname, onNavigate }: SidebarNavProps) {
  return (
    <nav aria-label={heading ?? "Main"} className="flex flex-col">
      {heading ? (
        <p className="px-3 pt-4 pb-1 text-[10px] tracking-[0.2em] text-ink-faint uppercase">
          {heading}
        </p>
      ) : null}
      {items.map((item) => {
        const isActive = isActiveRoute(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "border-l-2 px-3 py-1 text-[12px] transition-colors",
              isActive
                ? "border-term bg-term/8 text-term"
                : "border-transparent text-ink-dim hover:border-line-strong hover:text-ink",
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
