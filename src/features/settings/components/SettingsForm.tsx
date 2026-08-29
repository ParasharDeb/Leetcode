"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { Button } from "@/src/ui/Button";
import { StatusTag } from "@/src/ui/StatusTag";
import { EditorSettings } from "@/src/features/settings/components/EditorSettings";
import { IdentitySettings } from "@/src/features/settings/components/IdentitySettings";
import { NotificationSettings } from "@/src/features/settings/components/NotificationSettings";
import { hasErrors, validateSettings } from "@/src/features/settings/lib/validate";
import type { SettingsDraft, SettingsErrors } from "@/src/features/settings/types/settings";

interface SettingsFormProps {
  initial: SettingsDraft;
  username: string;
  college: string;
}

type SaveState = "idle" | "saved" | "invalid";

/** Preferences are held in this session until the accounts service exists. */
export function SettingsForm({ initial, username, college }: SettingsFormProps) {
  const [draft, setDraft] = useState(initial);
  const [errors, setErrors] = useState<SettingsErrors>({});
  const [saveState, setSaveState] = useState<SaveState>("idle");

  function update(patch: Partial<SettingsDraft>) {
    setDraft((current) => ({ ...current, ...patch }));
    setSaveState("idle");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validateSettings(draft);
    setErrors(found);
    setSaveState(hasErrors(found) ? "invalid" : "saved");
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
      <IdentitySettings
        draft={draft}
        errors={errors}
        username={username}
        college={college}
        onChange={update}
      />
      <EditorSettings draft={draft} errors={errors} onChange={update} />
      <NotificationSettings draft={draft} onChange={update} />

      <div className="flex flex-wrap items-center gap-3 border border-line bg-surface px-3 py-2">
        <Button type="submit" variant="primary">
          [ SAVE ]
        </Button>
        <Button
          onClick={() => {
            setDraft(initial);
            setErrors({});
            setSaveState("idle");
          }}
        >
          revert
        </Button>

        <div aria-live="polite" className="text-[12px]">
          {saveState === "saved" ? (
            <span className="flex items-center gap-2">
              <StatusTag label="OK" tone="green" />
              <span className="text-ink-dim">
                preferences applied to this session — accounts service not connected
              </span>
            </span>
          ) : null}
          {saveState === "invalid" ? (
            <span className="flex items-center gap-2">
              <StatusTag label="FAIL" tone="red" />
              <span className="text-term-red">fix the highlighted fields</span>
            </span>
          ) : null}
        </div>
      </div>
    </form>
  );
}
