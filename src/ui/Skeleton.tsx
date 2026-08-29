import { cn } from "@/src/shared/lib/cn";

interface SkeletonRowsProps {
  rows?: number;
  className?: string;
}

/** Static placeholder bars. No shimmer, no fake progress. */
export function SkeletonRows({ rows = 6, className }: SkeletonRowsProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)} aria-hidden>
      {Array.from({ length: rows }, (_, index) => (
        <div
          key={index}
          className="h-4 border border-line bg-panel"
          style={{ width: `${92 - (index % 4) * 11}%` }}
        />
      ))}
    </div>
  );
}

interface LoadingLogProps {
  /** Lines of console output describing what is being fetched. */
  lines: string[];
}

export function LoadingLog({ lines }: LoadingLogProps) {
  return (
    <div role="status" className="text-[12px] text-ink-faint">
      {lines.map((line) => (
        <p key={line}>
          <span className="text-term-deep">$ </span>
          {line}
        </p>
      ))}
    </div>
  );
}
