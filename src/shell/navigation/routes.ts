export interface NavItem {
  /** Terminal-style label, e.g. `~/problems`. */
  label: string;
  href: string;
  /** Shown in the top bar and terminal prompt as the working directory. */
  path: string;
}

export const PRIMARY_NAV: NavItem[] = [
  { label: "~/home", href: "/", path: "~" },
  { label: "~/problems", href: "/problems", path: "~/problems" },
  { label: "~/contests", href: "/contests", path: "~/contests" },
  { label: "~/leaderboard", href: "/leaderboard", path: "~/leaderboard" },
  { label: "~/submissions", href: "/submissions", path: "~/submissions" },
];

export const SYSTEM_NAV: NavItem[] = [
  { label: "~/settings", href: "/settings", path: "~/settings" },
  { label: "~/help", href: "/help", path: "~/help" },
];

/** Resolves the working directory shown in prompts for any pathname. */
export function resolvePath(pathname: string): string {
  if (pathname === "/") {
    return "~";
  }
  if (pathname.startsWith("/profile")) {
    return "~/profile";
  }
  const match = [...PRIMARY_NAV, ...SYSTEM_NAV].find(
    (item) => item.href !== "/" && pathname.startsWith(item.href),
  );
  if (!match) {
    return `~${pathname}`;
  }
  const rest = pathname.slice(match.href.length);
  return rest ? `${match.path}${rest}` : match.path;
}

/** True when a nav item should render as the active route. */
export function isActiveRoute(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}
