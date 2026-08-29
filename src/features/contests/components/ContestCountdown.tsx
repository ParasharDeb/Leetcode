"use client";

import { useEffect, useState } from "react";
import { formatDuration } from "@/src/shared/lib/format";

interface ContestCountdownProps {
  /** ISO timestamp the countdown runs towards. */
  target: string;
  label: string;
}

/** Ticks once per second. Renders placeholders until mounted. */
export function ContestCountdown({ target, label }: ContestCountdownProps) {
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => {
      const seconds = Math.round((new Date(target).getTime() - Date.now()) / 1000);
      setRemaining(Math.max(0, seconds));
    };
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, [target]);

  return (
    <div className="flex items-baseline gap-2">
      <span className="text-[11px] tracking-[0.14em] text-ink-faint uppercase">{label}</span>
      <span className="text-[15px] tabular-nums text-term" suppressHydrationWarning>
        {remaining === null ? "--:--:--" : formatDuration(remaining)}
      </span>
    </div>
  );
}
