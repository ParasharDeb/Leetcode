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
    case "memory_limit":
      return "MLE";
    case "output_limit":
      return "OLE";
    case "runtime_error":
      return "RE";
    case "compile_error":
      return "CE";
    case "internal_error":
      return "ERR";
    case "skipped":
      return "--";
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
    case "memory_limit":
      return "Memory Limit Exceeded";
    case "output_limit":
      return "Output Limit Exceeded";
    case "runtime_error":
      return "Runtime Error";
    case "compile_error":
      return "Compilation Error";
    case "internal_error":
      return "Judge Error";
    case "skipped":
      return "Not Run";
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
  if (verdict === "skipped") {
    return "neutral";
  }
  // A limit was hit rather than the answer being wrong: worth distinguishing,
  // because the fix is different.
  if (verdict === "time_limit" || verdict === "memory_limit" || verdict === "output_limit") {
    return "amber";
  }
  return "red";
}
