"use client";

import { Button } from "@/src/ui/Button";
import { StatusTag } from "@/src/ui/StatusTag";

interface ErrorStateProps {
  message: string;
  /** The service that failed, shown as diagnostic metadata. */
  process: string;
  code?: string;
  onRetry?: () => void;
}

export function ErrorState({
  message,
  process,
  code = "CONNECTION_FAILED",
  onRetry,
}: ErrorStateProps) {
  return (
    <div className="px-4 py-8 text-[12px]">
      <StatusTag label="ERROR" tone="red" />
      <p className="mt-3 text-ink">{message}</p>
      <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 text-ink-faint">
        <dt>process</dt>
        <dd>{process}</dd>
        <dt>status</dt>
        <dd className="text-term-red">{code}</dd>
      </dl>
      {onRetry ? (
        <Button className="mt-4" onClick={onRetry}>
          [ RETRY ]
        </Button>
      ) : null}
    </div>
  );
}
