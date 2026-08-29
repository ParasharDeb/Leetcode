"use client";

import { SegmentedTabs } from "@/src/ui/SegmentedTabs";
import { TextField } from "@/src/ui/TextField";
import type { RankingScope } from "@/src/features/leaderboard/types/ranking";

interface LeaderboardFiltersProps {
  scope: RankingScope;
  collegeLabel: string;
  year: string | null;
  years: string[];
  search: string;
  onScopeChange: (scope: RankingScope) => void;
  onYearChange: (year: string | null) => void;
  onSearchChange: (search: string) => void;
}

export function LeaderboardFilters({
  scope,
  collegeLabel,
  year,
  years,
  search,
  onScopeChange,
  onYearChange,
  onSearchChange,
}: LeaderboardFiltersProps) {
  return (
    <div className="flex flex-col gap-3 border border-line bg-surface p-3 lg:flex-row lg:items-end lg:justify-between">
      <SegmentedTabs
        label="Ranking scope"
        value={scope}
        onChange={onScopeChange}
        options={[
          { value: "college", label: collegeLabel },
          { value: "platform", label: "all colleges" },
        ]}
      />

      <div className="flex flex-wrap items-end gap-4">
        <div className="flex flex-col gap-1">
          <span className="text-[11px] uppercase tracking-[0.14em] text-ink-faint">Year</span>
          <select
            aria-label="Filter by academic year"
            value={year ?? ""}
            onChange={(event) => onYearChange(event.target.value || null)}
            className="border border-line bg-bg px-2 py-1 text-[12px] text-ink"
          >
            <option value="">all years</option>
            {years.map((entry) => (
              <option key={entry} value={entry}>
                {entry}
              </option>
            ))}
          </select>
        </div>

        <div className="w-full sm:w-[220px]">
          <TextField
            label="Find user"
            placeholder="username…"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
          />
        </div>
      </div>
    </div>
  );
}
