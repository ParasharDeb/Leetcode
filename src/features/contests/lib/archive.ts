import { CONTEST_BODIES } from "@/src/features/contests/data/contestBodies";
import { CONTESTS } from "@/src/features/contests/data/contests";
import type { Contest, ContestDetail } from "@/src/features/contests/types/contest";

export function listContests(): Contest[] {
  return CONTESTS;
}

export function findContest(slug: string): ContestDetail | undefined {
  const contest = CONTESTS.find((entry) => entry.slug === slug);
  const body = CONTEST_BODIES[slug];
  if (!contest || !body) {
    return undefined;
  }
  return { ...contest, ...body };
}

/** Finished contests, most recent first — the source of profile rating history. */
export function pastContests(): Contest[] {
  return CONTESTS.filter((contest) => contest.status === "ended").sort(
    (a, b) => new Date(b.startsAt).getTime() - new Date(a.startsAt).getTime(),
  );
}

/** Rank a user finished in a contest, when they took part. */
export function standingFor(slug: string, username: string): number | null {
  const detail = findContest(slug);
  const row = detail?.standings.find((entry) => entry.username === username);
  return row ? row.rank : null;
}
