"use client";

import { useEffect, useState } from "react";
import { LANGUAGES, type LanguageMeta } from "@/src/shared/lib/language";
import type { LanguageId } from "@/src/shared/types/domain";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080";

interface ApiLanguage {
  key: LanguageId;
  label: string;
  extension: string;
}

/**
 * The languages the judge box actually has, with the static table as a
 * fallback. The API reads them from the same source the executor does, so a
 * runtime upgrade on the judge shows up in the picker without a frontend
 * release — and, more importantly, cannot silently disagree with it.
 */
export function useLanguages(): LanguageMeta[] {
  const [languages, setLanguages] = useState<LanguageMeta[]>(LANGUAGES);

  useEffect(() => {
    const controller = new AbortController();

    fetch(`${API_URL}/meta/languages`, { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then((body: { languages?: ApiLanguage[] } | null) => {
        if (!body?.languages?.length) return;
        setLanguages(
          body.languages.map((language) => ({
            id: language.key,
            label: language.label,
            extension: language.extension,
          })),
        );
      })
      .catch(() => {
        // Offline or the API is down: the static table is still usable.
      });

    return () => controller.abort();
  }, []);

  return languages;
}
