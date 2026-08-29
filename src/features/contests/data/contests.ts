import type { Contest } from "@/src/features/contests/types/contest";

/** Contest calendar. Times are UTC; the UI renders them relative to now. */
export const CONTESTS: Contest[] = [
  { id: "c-041", slug: "weekly-41", name: "CodeTerm Weekly #41", status: "live", format: "points", startsAt: "2026-08-29T13:00:00Z", durationMinutes: 180, problemCount: 5, participants: 218, registered: true, rated: true },
  { id: "c-042", slug: "campus-sprint-12", name: "Campus Sprint #12", status: "upcoming", format: "icpc", startsAt: "2026-08-31T15:00:00Z", durationMinutes: 120, problemCount: 4, participants: 96, registered: true, rated: true },
  { id: "c-043", slug: "graph-lab-03", name: "Graph Lab #03", status: "upcoming", format: "practice", startsAt: "2026-09-05T15:00:00Z", durationMinutes: 150, problemCount: 6, participants: 41, registered: false, rated: false },
  { id: "c-040", slug: "weekly-40", name: "CodeTerm Weekly #40", status: "ended", format: "points", startsAt: "2026-08-22T13:00:00Z", durationMinutes: 180, problemCount: 5, participants: 241, registered: true, rated: true },
  { id: "c-039", slug: "freshers-open", name: "Freshers Open 2026", status: "ended", format: "icpc", startsAt: "2026-08-15T12:00:00Z", durationMinutes: 240, problemCount: 7, participants: 312, registered: true, rated: true },
  { id: "c-038", slug: "weekly-39", name: "CodeTerm Weekly #39", status: "ended", format: "points", startsAt: "2026-08-08T13:00:00Z", durationMinutes: 180, problemCount: 5, participants: 205, registered: false, rated: true },
];
