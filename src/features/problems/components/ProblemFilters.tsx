"use client";

import { SegmentedTabs } from "@/src/ui/SegmentedTabs";
import { TextField } from "@/src/ui/TextField";
import type {
  DifficultyFilter,
  ProblemQuery,
  ProgressFilter,
} from "@/src/features/problems/lib/filters";

const DIFFICULTY_OPTIONS = [
  { value: "all" as const, label: "all" },
  { value: "easy" as const, label: "easy" },
  { value: "medium" as const, label: "medium" },
  { value: "hard" as const, label: "hard" },
];

const PROGRESS_OPTIONS = [
  { value: "all" as const, label: "any" },
  { value: "solved" as const, label: "solved" },
  { value: "attempted" as const, label: "attempted" },
  { value: "todo" as const, label: "todo" },
];

interface ProblemFiltersProps {
  query: ProblemQuery;
  tags: string[];
  onChange: (query: ProblemQuery) => void;
}

export function ProblemFilters({ query, tags, onChange }: ProblemFiltersProps) {
  return (
    <div className="flex flex-col gap-3 border border-line bg-surface p-3 lg:flex-row lg:items-end lg:justify-between">
      <div className="w-full max-w-xs">
        <TextField
          label="Search"
          placeholder="grep problems…"
          value={query.search}
          onChange={(event) => onChange({ ...query, search: event.target.value })}
        />
      </div>

      <div className="flex flex-wrap items-end gap-4">
        <FilterGroup label="Level">
          <SegmentedTabs
            label="Difficulty"
            options={DIFFICULTY_OPTIONS}
            value={query.difficulty as DifficultyFilter}
            onChange={(difficulty) => onChange({ ...query, difficulty })}
          />
        </FilterGroup>

        <FilterGroup label="Status">
          <SegmentedTabs
            label="Progress"
            options={PROGRESS_OPTIONS}
            value={query.progress as ProgressFilter}
            onChange={(progress) => onChange({ ...query, progress })}
          />
        </FilterGroup>

        <FilterGroup label="Tag">
          <select
            aria-label="Filter by tag"
            value={query.tag ?? ""}
            onChange={(event) => onChange({ ...query, tag: event.target.value || null })}
            className="border border-line bg-bg px-2 py-1 text-[12px] text-ink"
          >
            <option value="">any tag</option>
            {tags.map((tag) => (
              <option key={tag} value={tag}>
                {tag}
              </option>
            ))}
          </select>
        </FilterGroup>
      </div>
    </div>
  );
}

function FilterGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="text-[11px] uppercase tracking-[0.14em] text-ink-faint">{label}</span>
      {children}
    </div>
  );
}
