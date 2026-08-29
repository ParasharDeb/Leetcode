import type { ActivityDay } from "@/src/features/profile/types/profile";

/** Deterministic hash so a user's heatmap is stable across renders. */
function seededCount(seed: string, day: number): number {
  let hash = 2166136261;
  for (let index = 0; index < seed.length; index += 1) {
    hash ^= seed.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  hash = Math.imul(hash ^ day, 2654435761);
  const bucket = Math.abs(hash) % 100;

  if (bucket < 38) {
    return 0;
  }
  if (bucket < 64) {
    return 1;
  }
  if (bucket < 84) {
    return 2;
  }
  if (bucket < 95) {
    return 4;
  }
  return 7;
}

const WEEKS = 26;
const DAYS = WEEKS * 7;

/** Builds the last 26 weeks of submission activity, oldest day first. */
export function buildActivity(username: string, endDate: Date): ActivityDay[] {
  const days: ActivityDay[] = [];
  for (let offset = DAYS - 1; offset >= 0; offset -= 1) {
    const date = new Date(endDate.getTime() - offset * 86400000);
    days.push({
      date: date.toISOString().slice(0, 10),
      submissions: seededCount(username, offset),
    });
  }
  return days;
}

export function activeDays(activity: ActivityDay[]): number {
  return activity.filter((day) => day.submissions > 0).length;
}

export function totalSubmissions(activity: ActivityDay[]): number {
  return activity.reduce((sum, day) => sum + day.submissions, 0);
}
