import type { LanguageId } from "@/src/shared/types/domain";

export interface LanguageMeta {
  id: LanguageId;
  label: string;
  /** Extension shown in the editor tab. */
  extension: string;
}

/**
 * Fallback metadata, used before `GET /meta/languages` answers and when the API
 * is unreachable.
 *
 * These versions are the ones judge0 actually ships, not the ones we would
 * prefer: its compiler image is frozen at 2019. Advertising Node 20 while the
 * judge runs Node 12 sends people chasing syntax errors that are really
 * missing features, so the server is the source of truth — see useLanguages.
 */
export const LANGUAGES: LanguageMeta[] = [
  { id: "cpp", label: "C++17 (GCC 9.2)", extension: "cpp" },
  { id: "python", label: "Python 3.8", extension: "py" },
  { id: "javascript", label: "JavaScript (Node 12.14)", extension: "js" },
  { id: "java", label: "Java (OpenJDK 13)", extension: "java" },
];

export function languageLabel(id: LanguageId): string {
  return LANGUAGES.find((language) => language.id === id)?.label ?? id;
}

export function languageExtension(id: LanguageId): string {
  return LANGUAGES.find((language) => language.id === id)?.extension ?? "txt";
}
