"use client";

import { cn } from "@/src/shared/lib/cn";

export interface TabOption<T extends string> {
  value: T;
  label: string;
  /** Optional count rendered after the label, e.g. `problems 42`. */
  count?: number;
}

interface SegmentedTabsProps<T extends string> {
  options: TabOption<T>[];
  value: T;
  onChange: (value: T) => void;
  label: string;
}

/** A row of terminal-style tabs. Arrow keys move between them. */
export function SegmentedTabs<T extends string>({
  options,
  value,
  onChange,
  label,
}: SegmentedTabsProps<T>) {
  return (
    <div role="tablist" aria-label={label} className="flex flex-wrap">
      {options.map((option) => {
        const isActive = option.value === value;
        return (
          <button
            key={option.value}
            role="tab"
            type="button"
            aria-selected={isActive}
            onClick={() => onChange(option.value)}
            className={cn(
              "-ml-px border px-3 py-1 text-[12px] transition-colors first:ml-0",
              isActive
                ? "z-10 border-term/50 bg-term/10 text-term"
                : "border-line text-ink-dim hover:border-line-strong hover:text-ink",
            )}
          >
            {option.label}
            {option.count === undefined ? null : (
              <span className="ml-2 text-ink-faint">{option.count}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
