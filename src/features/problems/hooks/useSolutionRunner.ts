"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  JudgeError,
  runSolution,
  type RunMode,
  type RunOutcome,
} from "@/src/features/problems/lib/judgeClient";
import type { LanguageId } from "@/src/shared/types/domain";

interface RunnerInput {
  code: string;
  language: LanguageId;
  problemSlug: string;
}

interface RunnerState {
  phase: "idle" | "running";
  outcome: RunOutcome | null;
  error: string | null;
  execute: (mode: RunMode) => void;
  reset: () => void;
}

/**
 * Drives run/submit against the real judge. Results arrive per test case over
 * a socket, so `outcome` is replaced as the run progresses rather than once at
 * the end.
 */
export function useSolutionRunner(input: RunnerInput): RunnerState {
  const [phase, setPhase] = useState<"idle" | "running">("idle");
  const [outcome, setOutcome] = useState<RunOutcome | null>(null);
  const [error, setError] = useState<string | null>(null);
  const abort = useRef<AbortController | null>(null);

  // Leaving the page mid-run should close the socket, not leak it.
  useEffect(() => () => abort.current?.abort(), []);

  const execute = useCallback(
    (mode: RunMode) => {
      abort.current?.abort();
      const controller = new AbortController();
      abort.current = controller;

      setPhase("running");
      setOutcome(null);
      setError(null);

      runSolution(
        {
          mode,
          problemSlug: input.problemSlug,
          languageKey: input.language,
          code: input.code,
        },
        (progress) => {
          if (!controller.signal.aborted) setOutcome(progress);
        },
        controller.signal,
      )
        .then((final) => {
          if (!controller.signal.aborted) setOutcome(final);
        })
        .catch((cause: unknown) => {
          if (controller.signal.aborted) return;
          // Anything that is not a JudgeError is a bug rather than a judge
          // outage, so say so instead of blaming the judge.
          setError(
            cause instanceof JudgeError
              ? cause.message
              : `Unexpected error: ${cause instanceof Error ? cause.message : String(cause)}`,
          );
        })
        .finally(() => {
          if (!controller.signal.aborted) setPhase("idle");
        });
    },
    [input.code, input.language, input.problemSlug],
  );

  const reset = useCallback(() => {
    abort.current?.abort();
    setOutcome(null);
    setError(null);
    setPhase("idle");
  }, []);

  return { phase, outcome, error, execute, reset };
}
