import type { Metadata } from "next";
import { PageHeader, PageShell } from "@/src/shell/components/PageShell";
import { SettingsForm } from "@/src/features/settings/components/SettingsForm";
import { CURRENT_USER } from "@/src/shell/data/session";
import { findDirectoryUser } from "@/src/shared/data/users";
import type { SettingsDraft } from "@/src/features/settings/types/settings";

export const metadata: Metadata = {
  title: "Settings",
};

export default function SettingsPage() {
  const user = findDirectoryUser(CURRENT_USER.username);

  const initial: SettingsDraft = {
    displayName: CURRENT_USER.displayName,
    year: user ? user.year : "Y1",
    defaultLanguage: "cpp",
    tabSize: 4,
    revealHints: false,
    contestReminders: true,
    ratingUpdates: true,
  };

  return (
    <PageShell>
      <PageHeader
        title="Settings"
        description="Account, editor and notification preferences."
      />
      <SettingsForm
        initial={initial}
        username={CURRENT_USER.username}
        college={CURRENT_USER.college}
      />
    </PageShell>
  );
}
