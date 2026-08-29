import { cn } from "@/src/shared/lib/cn";
import { SERVICES, type ServiceStatus } from "@/src/shell/data/session";
import type { Tone } from "@/src/shared/types/domain";

const STATE_TONE: Record<ServiceStatus["state"], Tone> = {
  OK: "green",
  RUN: "cyan",
  IDLE: "neutral",
  WAIT: "amber",
  FAIL: "red",
};

const STATE_CLASS: Record<Tone, string> = {
  green: "text-term",
  cyan: "text-term-cyan",
  amber: "text-term-amber",
  red: "text-term-red",
  neutral: "text-ink-faint",
};

interface SystemServicesProps {
  className?: string;
}

/** Compact service health list shown in the sidebar. */
export function SystemServices({ className }: SystemServicesProps) {
  return (
    <div className={cn("px-3", className)}>
      <p className="text-[10px] tracking-[0.2em] text-ink-faint uppercase">Services</p>
      <ul className="mt-1 flex flex-col gap-0.5">
        {SERVICES.map((service) => (
          <li key={service.name} className="flex justify-between gap-2 text-[11px]">
            <span className="truncate text-ink-dim">{service.name}</span>
            <span className={STATE_CLASS[STATE_TONE[service.state]]}>{service.state}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
