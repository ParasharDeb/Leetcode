/** Formatting helpers for the technical metadata shown across the app. */

export function formatRuntime(ms: number | null): string {
  if (ms === null) {
    return "--";
  }
  return `${ms} ms`;
}

export function formatMemory(kb: number | null): string {
  if (kb === null) {
    return "--";
  }
  if (kb < 1024) {
    return `${kb} KB`;
  }
  return `${(kb / 1024).toFixed(1)} MB`;
}

export function formatPercent(value: number): string {
  return `${value.toFixed(1)}%`;
}

export function padRank(rank: number): string {
  return rank < 10 ? `0${rank}` : String(rank);
}

export function formatStreak(days: number): string {
  return `${days}d`;
}

/** Deterministic, timezone-stable timestamp so server and client agree. */
export function formatTimestamp(iso: string): string {
  const date = new Date(iso);
  const yyyy = date.getUTCFullYear();
  const mm = two(date.getUTCMonth() + 1);
  const dd = two(date.getUTCDate());
  const hh = two(date.getUTCHours());
  const mi = two(date.getUTCMinutes());
  return `${yyyy}-${mm}-${dd} ${hh}:${mi}`;
}

export function formatDuration(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  return `${two(hours)}:${two(minutes)}:${two(seconds)}`;
}

/** "3h ago" style, relative to a fixed reference so output stays stable. */
export function formatRelative(iso: string, now: Date): string {
  const diffMinutes = Math.round((now.getTime() - new Date(iso).getTime()) / 60000);
  if (diffMinutes < 1) {
    return "just now";
  }
  if (diffMinutes < 60) {
    return `${diffMinutes}m ago`;
  }
  const hours = Math.round(diffMinutes / 60);
  if (hours < 24) {
    return `${hours}h ago`;
  }
  return `${Math.round(hours / 24)}d ago`;
}

function two(value: number): string {
  return value < 10 ? `0${value}` : String(value);
}
