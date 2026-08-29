import type { Difficulty, Tone } from "@/src/shared/types/domain";
import type { ProblemProgress } from "@/src/features/problems/types/problem";

export function difficultyLabel(difficulty: Difficulty): string {
  return difficulty.toUpperCase();
}

export function difficultyTone(difficulty: Difficulty): Tone {
  if (difficulty === "easy") {
    return "green";
  }
  if (difficulty === "medium") {
    return "amber";
  }
  return "red";
}

export function difficultyClass(difficulty: Difficulty): string {
  if (difficulty === "easy") {
    return "text-term";
  }
  if (difficulty === "medium") {
    return "text-term-amber";
  }
  return "text-term-red";
}

/** Progress rendered the way the judge prints it: [AC], [..], [--]. */
export function progressMark(progress: ProblemProgress): string {
  if (progress === "solved") {
    return "[AC]";
  }
  if (progress === "attempted") {
    return "[..]";
  }
  return "[--]";
}

export function progressLabel(progress: ProblemProgress): string {
  if (progress === "solved") {
    return "Solved";
  }
  if (progress === "attempted") {
    return "Attempted";
  }
  return "Not started";
}

export function progressClass(progress: ProblemProgress): string {
  if (progress === "solved") {
    return "text-term";
  }
  if (progress === "attempted") {
    return "text-term-amber";
  }
  return "text-ink-faint";
}
