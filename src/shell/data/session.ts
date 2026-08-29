import type { SessionUser } from "@/src/shared/types/domain";

/** The signed-in user. Replaced by the auth service once it exists. */
export const CURRENT_USER: SessionUser = {
  username: "parashar_deb",
  displayName: "Parashar Deb",
  college: "IIIT Guwahati",
  host: "codeterm",
  rating: 1487,
  collegeRank: 24,
  solved: 245,
  streakDays: 14,
};

export interface ServiceStatus {
  name: string;
  /** Short status code rendered inside a StatusTag. */
  state: "OK" | "RUN" | "IDLE" | "WAIT" | "FAIL";
  detail: string;
}

export const SERVICES: ServiceStatus[] = [
  { name: "judge", state: "OK", detail: "4 workers" },
  { name: "contest-clock", state: "RUN", detail: "sync 0.2s" },
  { name: "rank-index", state: "IDLE", detail: "rebuilt 12m" },
];
