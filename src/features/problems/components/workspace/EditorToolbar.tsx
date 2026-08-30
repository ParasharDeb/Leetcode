"use client";

import { Button } from "@/src/ui/Button";
import { useLanguages } from "@/src/shared/lib/useLanguages";
import type { LanguageId } from "@/src/shared/types/domain";

interface EditorToolbarProps {
  language: LanguageId;
  fileName: string;
  isRunning: boolean;
  onLanguageChange: (language: LanguageId) => void;
  onRun: () => void;
  onSubmit: () => void;
  onReset: () => void;
}

export function EditorToolbar({
  language,
  fileName,
  isRunning,
  onLanguageChange,
  onRun,
  onSubmit,
  onReset,
}: EditorToolbarProps) {
  // What the judge box actually has installed, not what we hope it has.
  const languages = useLanguages();

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-3 py-1.5">
      <div className="flex items-center gap-3">
        <select
          aria-label="Language"
          value={language}
          onChange={(event) => onLanguageChange(event.target.value as LanguageId)}
          className="border border-line bg-bg px-2 py-0.5 text-[12px] text-ink"
        >
          {languages.map((entry) => (
            <option key={entry.id} value={entry.id}>
              {entry.label}
            </option>
          ))}
        </select>
        <span className="text-[11px] text-ink-faint">{fileName}</span>
      </div>

      <div className="flex items-center gap-2">
        <Button onClick={onReset} disabled={isRunning}>
          reset
        </Button>
        <Button onClick={onRun} disabled={isRunning}>
          {isRunning ? "running…" : "run"}
        </Button>
        <Button variant="primary" onClick={onSubmit} disabled={isRunning}>
          submit
        </Button>
      </div>
    </div>
  );
}
