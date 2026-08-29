import { languageExtension, languageLabel } from "@/src/shared/lib/language";
import { Panel, PanelHeader } from "@/src/ui/Panel";
import type { LanguageId } from "@/src/shared/types/domain";

interface SubmissionSourceProps {
  source: string;
  language: LanguageId;
}

export function SubmissionSource({ source, language }: SubmissionSourceProps) {
  const lines = source.split("\n");

  return (
    <Panel>
      <PanelHeader title={`solution.${languageExtension(language)}`} meta={languageLabel(language)} />
      <div className="flex overflow-x-auto">
        <div
          aria-hidden
          className="shrink-0 border-r border-line px-2 py-2 text-right text-[12px] leading-5 text-ink-faint select-none"
        >
          {lines.map((_, index) => (
            <div key={index}>{index + 1}</div>
          ))}
        </div>
        <pre className="px-3 py-2 text-[12px] leading-5 text-ink-dim">{source}</pre>
      </div>
    </Panel>
  );
}
