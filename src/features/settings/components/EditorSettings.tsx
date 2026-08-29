"use client";

import { LANGUAGES } from "@/src/shared/lib/language";
import { SettingsSection, SettingToggle } from "@/src/features/settings/components/SettingsSection";
import { TextField } from "@/src/ui/TextField";
import type { LanguageId } from "@/src/shared/types/domain";
import type { SettingsDraft, SettingsErrors } from "@/src/features/settings/types/settings";

interface EditorSettingsProps {
  draft: SettingsDraft;
  errors: SettingsErrors;
  onChange: (patch: Partial<SettingsDraft>) => void;
}

export function EditorSettings({ draft, errors, onChange }: EditorSettingsProps) {
  return (
    <SettingsSection
      title="Editor"
      description="Defaults applied whenever you open a problem workspace."
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <label
            htmlFor="settings-language"
            className="text-[11px] uppercase tracking-[0.14em] text-ink-faint"
          >
            Default language
          </label>
          <select
            id="settings-language"
            value={draft.defaultLanguage}
            onChange={(event) => onChange({ defaultLanguage: event.target.value as LanguageId })}
            className="border border-line bg-bg px-2 py-1 text-[12px] text-ink"
          >
            {LANGUAGES.map((language) => (
              <option key={language.id} value={language.id}>
                {language.label}
              </option>
            ))}
          </select>
        </div>

        <TextField
          label="Tab size"
          type="number"
          min={2}
          max={8}
          value={draft.tabSize}
          error={errors.tabSize}
          hint="Spaces inserted by the Tab key."
          onChange={(event) => onChange({ tabSize: Number(event.target.value) })}
        />
      </div>

      <SettingToggle
        label="Reveal hints automatically"
        hint="Expand every hint when a problem opens instead of keeping them collapsed."
        checked={draft.revealHints}
        onChange={(revealHints) => onChange({ revealHints })}
      />
    </SettingsSection>
  );
}
