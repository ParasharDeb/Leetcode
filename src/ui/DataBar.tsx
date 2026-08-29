import { cn } from "@/src/shared/lib/cn";
import type { Tone } from "@/src/shared/types/domain";

const TONE_CLASS: Record<Tone, string> = {
  green: "bg-term",
  cyan: "bg-term-cyan",
  amber: "bg-term-amber",
  red: "bg-term-red",
  neutral: "bg-ink-faint",
};

interface DataBarProps {
  /** 0–1. Values outside the range are clamped. */
  ratio: number;
  tone?: Tone;
  className?: string;
}

/** A flat proportion bar used for solved counts and acceptance rates. */
export function DataBar({ ratio, tone = "green", className }: DataBarProps) {
  const width = Math.round(Math.min(Math.max(ratio, 0), 1) * 100);
  return (
    <div className={cn("h-1 w-full bg-line", className)} aria-hidden>
      <div className={cn("h-full", TONE_CLASS[tone])} style={{ width: `${width}%` }} />
    </div>
  );
}
