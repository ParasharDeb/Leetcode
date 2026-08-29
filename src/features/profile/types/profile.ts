import type { Difficulty } from "@/src/shared/types/domain";

export interface SolvedBreakdown {
  difficulty: Difficulty;
  solved: number;
  /** Problems of this difficulty in the archive. */
  total: number;
}

export interface ContestResult {
  slug: string;
  name: string;
  date: string;
  rank: number | null;
  ratingAfter: number;
  delta: number;
}

/** One day of the activity heatmap. */
export interface ActivityDay {
  date: string;
  submissions: number;
}

export interface Profile {
  username: string;
  displayName: string;
  college: string;
  year: string;
  joinedAt: string;
  rating: number;
  peakRating: number;
  ratingDelta: number;
  collegeRank: number;
  platformRank: number;
  solvedTotal: number;
  breakdown: SolvedBreakdown[];
  streakDays: number;
  longestStreak: number;
  contests: ContestResult[];
  activity: ActivityDay[];
}
