"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { simulateJudge, type RunMode, type RunOutcome } from "@/src/features/problems/lib/simulateJudge";
import type { TestCase } from "@/src/features/problems/types/problem";

const JUDGE_DELAY_MS = 600;

interface RunnerInput {
  code: string;
  starter: string;
  tests: TestCase[];
  problemId: string;
  hiddenTests: number;
}

interface RunnerState {
  phase: "idle" | "running";
  outcome: RunOutcome | null;
  execute: (mode: RunMode) => void;
  reset: () => void;
}

/**
 * Drives run/submit. Swapping `simulateJudge` for a real API call is the only
 * change needed once the judge service exists.
 */
export function useSolutionRunner(input: RunnerInput): RunnerState {
  const [phase, setPhase] = useState<"idle" | "running">("idle");
  const [outcome, setOutcome] = useState<RunOutcome | null>(null);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current !== null) {
        window.clearTimeout(timer.current);
      }
    };
  }, []);

  const execute = useCallback(
    (mode: RunMode) => {
      setPhase("running");
      setOutcome(null);
      if (timer.current !== null) {
        window.clearTimeout(timer.current);
      }
      timer.current = window.setTimeout(() => {
        setOutcome(simulateJudge({ ...input, mode }));
        setPhase("idle");
      }, JUDGE_DELAY_MS);
    },
    [input],
  );

  const reset = useCallback(() => {
    setOutcome(null);
    setPhase("idle");
  }, []);

  return { phase, outcome, execute, reset };
}
