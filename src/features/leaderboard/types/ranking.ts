export type RankingScope = "college" | "platform";

export interface RankedUser {
  rank: number;
  username: string;
  displayName: string;
  college: string;
  year: string;
  rating: number;
  ratingDelta: number;
  solved: number;
  streakDays: number;
}
