import { DIRECTORY, solvedTotal, type DirectoryUser } from "@/src/shared/data/users";
import type { RankedUser, RankingScope } from "@/src/features/leaderboard/types/ranking";

function toRanked(user: DirectoryUser, rank: number): RankedUser {
  return {
    rank,
    username: user.username,
    displayName: user.displayName,
    college: user.college,
    year: user.year,
    rating: user.rating,
    ratingDelta: user.ratingDelta,
    solved: solvedTotal(user),
    streakDays: user.streakDays,
  };
}

/** Rankings are rating-ordered; ties fall back to solved count. */
export function getRanking(scope: RankingScope, college: string): RankedUser[] {
  const pool = scope === "college"
    ? DIRECTORY.filter((user) => user.college === college)
    : DIRECTORY;

  return [...pool]
    .sort((a, b) => b.rating - a.rating || solvedTotal(b) - solvedTotal(a))
    .map((user, index) => toRanked(user, index + 1));
}

export function findRank(rows: RankedUser[], username: string): RankedUser | undefined {
  return rows.find((row) => row.username === username);
}

export function filterByYear(rows: RankedUser[], year: string | null): RankedUser[] {
  if (!year) {
    return rows;
  }
  return rows.filter((row) => row.year === year);
}

/** Academic years present in a ranking, ordered Y1..Y4. */
export function availableYears(rows: RankedUser[]): string[] {
  return Array.from(new Set(rows.map((row) => row.year))).sort();
}

export function formatDelta(delta: number): string {
  return delta > 0 ? `+${delta}` : String(delta);
}
