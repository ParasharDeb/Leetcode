import type { Difficulty } from "@/src/shared/types/domain";

export type ContestStatus = "live" | "upcoming" | "ended";

/** Scoring model, shown so participants know what they are entering. */
export type ContestFormat = "icpc" | "points" | "practice";

export interface Contest {
  id: string;
  slug: string;
  name: string;
  status: ContestStatus;
  format: ContestFormat;
  startsAt: string;
  durationMinutes: number;
  problemCount: number;
  participants: number;
  registered: boolean;
  rated: boolean;
}

export interface ContestProblem {
  /** Contest label, e.g. `A`. */
  label: string;
  slug: string;
  title: string;
  difficulty: Difficulty;
  points: number;
  solvedCount: number;
  /** Whether the signed-in user has solved it in this contest. */
  solvedByUser: boolean;
}

export interface ContestStanding {
  rank: number;
  username: string;
  solved: number;
  penaltyMinutes: number;
  score: number;
}

export interface ContestDetail extends Contest {
  summary: string[];
  rules: string[];
  problems: ContestProblem[];
  standings: ContestStanding[];
}
