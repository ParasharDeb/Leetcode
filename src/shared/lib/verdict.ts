import type { Tone, Verdict } from "@/src/shared/types/domain";

/** Short judge code, as it appears in tables and logs. */
export function verdictCode(verdict: Verdict): string {
  switch (verdict) {
    case "accepted":
      return "AC";
    case "wrong_answer":
      return "WA";
    case "time_limit":
      return "TLE";
    case "runtime_error":
      return "RE";
    case "compile_error":
      return "CE";
    case "pending":
      return "...";
  }
}

export function verdictLabel(verdict: Verdict): string {
  switch (verdict) {
    case "accepted":
      return "Accepted";
    case "wrong_answer":
      return "Wrong Answer";
    case "time_limit":
      return "Time Limit Exceeded";
    case "runtime_error":
      return "Runtime Error";
    case "compile_error":
      return "Compilation Error";
    case "pending":
      return "Judging";
  }
}

export function verdictTone(verdict: Verdict): Tone {
  if (verdict === "accepted") {
    return "green";
  }
  if (verdict === "pending") {
    return "cyan";
  }
  if (verdict === "time_limit") {
    return "amber";
  }
  return "red";
}
