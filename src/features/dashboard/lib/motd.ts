import type { SessionUser } from "@/src/shared/types/domain";

/** Login banner lines: session facts, not marketing copy. */
export function buildMotd(user: SessionUser, unsolved: number, liveRound: string | null): string[] {
  const lines = [
    `last login: today · ${user.college}`,
    `${user.solved} problems solved · ${user.streakDays} day streak · rank #${user.collegeRank}`,
    `${unsolved} indexed problems still unsolved`,
  ];

  if (liveRound) {
    lines.push(`round in progress: ${liveRound}`);
  }

  return lines;
}
