import { NOW } from "@/src/shared/lib/clock";
import { findDirectoryUser, solvedTotal } from "@/src/shared/data/users";
import { pastContests, standingFor } from "@/src/features/contests";
import { getRanking } from "@/src/features/leaderboard";
import { archiveSize } from "@/src/features/problems";
import { buildActivity } from "@/src/features/profile/lib/activity";
import type { ContestResult, Profile } from "@/src/features/profile/types/profile";

/** Rating movement for a finished contest the user actually entered. */
function deltaFor(rank: number | null, latestDelta: number, isLatest: boolean): number {
  if (rank === null) {
    return 0;
  }
  if (isLatest) {
    return latestDelta;
  }
  return rank <= 3 ? 34 - rank * 4 : 18 - rank * 3;
}

function buildContestHistory(username: string, rating: number, latestDelta: number): ContestResult[] {
  let runningRating = rating;

  return pastContests().map((contest, index) => {
    const rank = standingFor(contest.slug, username);
    const delta = deltaFor(rank, latestDelta, index === 0);
    const ratingAfter = runningRating;
    runningRating -= delta;

    return {
      slug: contest.slug,
      name: contest.name,
      date: contest.startsAt.slice(0, 10),
      rank,
      ratingAfter,
      delta,
    };
  });
}

export function buildProfile(username: string): Profile | undefined {
  const user = findDirectoryUser(username);
  if (!user) {
    return undefined;
  }

  const collegeRank = getRanking("college", user.college).findIndex(
    (row) => row.username === username,
  );
  const platformRank = getRanking("platform", user.college).findIndex(
    (row) => row.username === username,
  );
  const archive = archiveSize();

  return {
    username: user.username,
    displayName: user.displayName,
    college: user.college,
    year: user.year,
    joinedAt: user.joinedAt,
    rating: user.rating,
    peakRating: user.peakRating,
    ratingDelta: user.ratingDelta,
    collegeRank: collegeRank + 1,
    platformRank: platformRank + 1,
    solvedTotal: solvedTotal(user),
    breakdown: [
      { difficulty: "easy", solved: user.solvedEasy, total: archive.easy },
      { difficulty: "medium", solved: user.solvedMedium, total: archive.medium },
      { difficulty: "hard", solved: user.solvedHard, total: archive.hard },
    ],
    streakDays: user.streakDays,
    longestStreak: user.longestStreak,
    contests: buildContestHistory(username, user.rating, user.ratingDelta),
    activity: buildActivity(username, NOW),
  };
}
