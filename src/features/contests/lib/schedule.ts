import { NOW } from "@/src/shared/lib/clock";
import { CONTESTS } from "@/src/features/contests/data/contests";
import type { Contest, ContestFormat, ContestStatus } from "@/src/features/contests/types/contest";

export function endsAt(contest: Contest): Date {
  return new Date(new Date(contest.startsAt).getTime() + contest.durationMinutes * 60000);
}

/** Seconds until a contest starts, or until it ends when it is live. */
export function secondsUntilBoundary(contest: Contest, now: Date = NOW): number {
  const target = contest.status === "live" ? endsAt(contest) : new Date(contest.startsAt);
  return Math.max(0, Math.round((target.getTime() - now.getTime()) / 1000));
}

export function contestsByStatus(status: ContestStatus): Contest[] {
  return CONTESTS.filter((contest) => contest.status === status);
}

export function liveContest(): Contest | undefined {
  return CONTESTS.find((contest) => contest.status === "live");
}

export function formatLabel(format: ContestFormat): string {
  if (format === "icpc") {
    return "ICPC";
  }
  if (format === "points") {
    return "POINTS";
  }
  return "PRACTICE";
}

export function statusLabel(status: ContestStatus): string {
  if (status === "live") {
    return "RUN";
  }
  if (status === "upcoming") {
    return "WAIT";
  }
  return "DONE";
}

export function formatWindow(contest: Contest): string {
  const start = new Date(contest.startsAt);
  const hours = Math.floor(contest.durationMinutes / 60);
  const minutes = contest.durationMinutes % 60;
  const length = minutes === 0 ? `${hours}h` : `${hours}h${minutes}m`;
  return `${start.toISOString().slice(0, 16).replace("T", " ")} UTC · ${length}`;
}
