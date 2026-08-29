export interface ActivityEntry {
  time: string;
  /** Log channel, shown before the message. */
  channel: "judge" | "contest" | "rank" | "system";
  message: string;
}

/** The session log shown on the dashboard, newest last like a real tail. */
export const ACTIVITY_LOG: ActivityEntry[] = [
  { time: "09:14", channel: "system", message: "session opened from 10.12.4.87" },
  { time: "11:04", channel: "judge", message: "number-of-islands accepted in 42 ms" },
  { time: "11:06", channel: "rank", message: "college rank held at #24" },
  { time: "13:00", channel: "contest", message: "weekly-41 started — you are registered" },
  { time: "13:31", channel: "judge", message: "weekly-41 problem C accepted" },
  { time: "13:52", channel: "judge", message: "trapping-rain-water exceeded time limit" },
  { time: "14:02", channel: "system", message: "streak extended to 14 days" },
];
