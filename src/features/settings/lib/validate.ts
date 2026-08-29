import type { SettingsDraft, SettingsErrors } from "@/src/features/settings/types/settings";

const YEARS = ["Y1", "Y2", "Y3", "Y4"];

export function validateSettings(draft: SettingsDraft): SettingsErrors {
  const errors: SettingsErrors = {};

  if (draft.displayName.trim().length < 2) {
    errors.displayName = "Display name needs at least 2 characters.";
  }
  if (!YEARS.includes(draft.year)) {
    errors.year = `Year must be one of ${YEARS.join(", ")}.`;
  }
  if (draft.tabSize < 2 || draft.tabSize > 8) {
    errors.tabSize = "Tab size must be between 2 and 8.";
  }

  return errors;
}

export function hasErrors(errors: SettingsErrors): boolean {
  return Object.keys(errors).length > 0;
}

export { YEARS };
