import type { LanguageId } from "@/src/shared/types/domain";

export interface SettingsDraft {
  displayName: string;
  year: string;
  defaultLanguage: LanguageId;
  tabSize: number;
  revealHints: boolean;
  contestReminders: boolean;
  ratingUpdates: boolean;
}

export type SettingsErrors = Partial<Record<keyof SettingsDraft, string>>;
