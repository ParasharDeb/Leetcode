"use client";

import { SettingsSection } from "@/src/features/settings/components/SettingsSection";
import { YEARS } from "@/src/features/settings/lib/validate";
import { TextField } from "@/src/ui/TextField";
import type { SettingsDraft, SettingsErrors } from "@/src/features/settings/types/settings";

interface IdentitySettingsProps {
  draft: SettingsDraft;
  errors: SettingsErrors;
  username: string;
  college: string;
  onChange: (patch: Partial<SettingsDraft>) => void;
}

export function IdentitySettings({
  draft,
  errors,
  username,
  college,
  onChange,
}: IdentitySettingsProps) {
  return (
    <SettingsSection
      title="Identity"
      description="How you appear on the leaderboard and in contest standings. Your username and college are issued by your institution and cannot be changed here."
    >
      <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-[12px]">
        <dt className="text-ink-faint">username</dt>
        <dd className="text-term">{username}</dd>
        <dt className="text-ink-faint">college</dt>
        <dd className="text-ink-dim">{college}</dd>
      </dl>

      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          label="Display name"
          value={draft.displayName}
          error={errors.displayName}
          onChange={(event) => onChange({ displayName: event.target.value })}
        />

        <div className="flex flex-col gap-1">
          <label
            htmlFor="settings-year"
            className="text-[11px] uppercase tracking-[0.14em] text-ink-faint"
          >
            Academic year
          </label>
          <select
            id="settings-year"
            value={draft.year}
            onChange={(event) => onChange({ year: event.target.value })}
            className="border border-line bg-bg px-2 py-1 text-[12px] text-ink"
          >
            {YEARS.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
          {errors.year ? <p className="text-[11px] text-term-red">{errors.year}</p> : null}
        </div>
      </div>
    </SettingsSection>
  );
}
