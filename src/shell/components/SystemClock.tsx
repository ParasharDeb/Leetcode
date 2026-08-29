"use client";

import { useEffect, useState } from "react";

/** Live UTC clock. Renders nothing until mounted so SSR and client agree. */
export function SystemClock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setTime(new Date().toISOString().slice(11, 19));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <span className="tabular-nums text-ink-faint" suppressHydrationWarning>
      {time ? `${time} UTC` : "--:--:-- UTC"}
    </span>
  );
}
