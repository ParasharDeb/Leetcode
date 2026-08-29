export interface JudgeProcess {
  pid: string;
  name: string;
  state: "RUN" | "IDLE" | "WAIT" | "OK";
  /** Uptime or last-run duration, mm:ss. */
  time: string;
  detail: string;
}

/** What the judge cluster is doing right now. */
export const PROCESSES: JudgeProcess[] = [
  { pid: "1337", name: "code-runner", state: "RUN", time: "00:12", detail: "3 jobs queued" },
  { pid: "1338", name: "test-harness", state: "RUN", time: "00:09", detail: "62 cases" },
  { pid: "8080", name: "api-server", state: "OK", time: "12:10", detail: "p95 41ms" },
  { pid: "9021", name: "rank-index", state: "IDLE", time: "12:04", detail: "next rebuild 04:00" },
  { pid: "9044", name: "contest-clock", state: "WAIT", time: "01:38", detail: "weekly-41 ends 16:00" },
];
