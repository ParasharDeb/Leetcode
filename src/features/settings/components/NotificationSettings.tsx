"use client";

import { SettingsSection, SettingToggle } from "@/src/features/settings/components/SettingsSection";
import type { SettingsDraft } from "@/src/features/settings/types/settings";

interface NotificationSettingsProps {
  draft: SettingsDraft;
  onChange: (patch: Partial<SettingsDraft>) => void;
}

export function NotificationSettings({ draft, onChange }: NotificationSettingsProps) {
  return (
    <SettingsSection
      title="Notifications"
      description="Delivered to your college email address. Both are off by default for new accounts."
    >
      <SettingToggle
        label="Contest reminders"
        hint="One message an hour before a round you are registered for."
        checked={draft.contestReminders}
        onChange={(contestReminders) => onChange({ contestReminders })}
      />
      <SettingToggle
        label="Rating updates"
        hint="A summary when your rating changes after a rated round."
        checked={draft.ratingUpdates}
        onChange={(ratingUpdates) => onChange({ ratingUpdates })}
      />
    </SettingsSection>
  );
}
