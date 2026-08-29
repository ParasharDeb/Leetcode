import type { LanguageId } from "@/src/shared/types/domain";

interface LanguageMeta {
  id: LanguageId;
  label: string;
  /** Extension shown in the editor tab. */
  extension: string;
}

export const LANGUAGES: LanguageMeta[] = [
  { id: "cpp", label: "C++17", extension: "cpp" },
  { id: "python", label: "Python 3", extension: "py" },
  { id: "javascript", label: "Node 20", extension: "js" },
  { id: "java", label: "Java 17", extension: "java" },
];

export function languageLabel(id: LanguageId): string {
  return LANGUAGES.find((language) => language.id === id)?.label ?? id;
}

export function languageExtension(id: LanguageId): string {
  return LANGUAGES.find((language) => language.id === id)?.extension ?? "txt";
}
