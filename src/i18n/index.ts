import type { Locale } from "./types";
import { bg } from "./locales/bg";
import { en } from "./locales/en";
import { de } from "./locales/de";
import { fr } from "./locales/fr";
import { it } from "./locales/it";
import { ru } from "./locales/ru";
import { PART_IDS, REGIONS, GROUPS } from "../data/model";

export const LOCALES: Record<string, Locale> = { bg, en, de, fr, it, ru };

/** Order shown in the language switcher. */
export const LOCALE_ORDER = ["bg", "en", "de", "fr", "it", "ru"] as const;
export type LocaleCode = (typeof LOCALE_ORDER)[number];

const STORAGE_KEY = "psychosomatics.lang";
const FALLBACK: LocaleCode = "en";

export function detectLocale(): LocaleCode {
  const param = new URLSearchParams(location.search).get("lang");
  if (param && param in LOCALES) return param as LocaleCode;
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored && stored in LOCALES) return stored as LocaleCode;
  const nav = navigator.language.slice(0, 2).toLowerCase();
  if (nav in LOCALES) return nav as LocaleCode;
  return FALLBACK;
}

export function persistLocale(code: LocaleCode): void {
  localStorage.setItem(STORAGE_KEY, code);
}

export function getLocale(code: string): Locale {
  return LOCALES[code] ?? LOCALES[FALLBACK];
}

/**
 * Dev-only sanity check: every locale must cover every part id, region id and
 * group id. Logs (does not throw) so a missing translation never blanks the UI.
 */
export function validateLocales(): void {
  if (!import.meta.env.DEV) return;
  const regionIds = REGIONS.map((r) => r.id);
  for (const [code, loc] of Object.entries(LOCALES)) {
    const missingParts = PART_IDS.filter((id) => !loc.parts[id]);
    const missingRegions = regionIds.filter((id) => !loc.regions[id]);
    const missingGroups = GROUPS.filter((id) => !loc.groups[id]);
    if (missingParts.length || missingRegions.length || missingGroups.length) {
      console.warn(
        `[i18n] locale "${code}" is incomplete`,
        { missingParts, missingRegions, missingGroups },
      );
    }
  }
}
