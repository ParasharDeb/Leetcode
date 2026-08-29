import { cn } from "@/src/shared/lib/cn";
import type { Tone } from "@/src/shared/types/domain";

const TONE_CLASS: Record<Tone, string> = {
  green: "text-term border-term/40",
  cyan: "text-term-cyan border-term-cyan/40",
  amber: "text-term-amber border-term-amber/40",
  red: "text-term-red border-term-red/40",
  neutral: "text-ink-dim border-line-strong",
};

interface StatusTagProps {
  /** Short code such as AC, WA, TLE, RUN, IDLE. */
  label: string;
  tone?: Tone;
  className?: string;
}

/** The platform's status language: `[ AC ]`, `[ RUN ]`, `[ FAIL ]`. */
export function StatusTag({ label, tone = "neutral", className }: StatusTagProps) {
  return (
    <span
      className={cn(
        "inline-block border px-1.5 py-px text-[11px] tracking-[0.08em] whitespace-nowrap",
        TONE_CLASS[tone],
        className,
      )}
    >
      [ {label} ]
    </span>
  );
}
