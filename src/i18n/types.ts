// Shape every locale file must satisfy. The compiler enforces that each locale
// provides the full UI string set; part/region/group records are checked for
// completeness at runtime in dev (see i18n/index.ts).

export interface PartContent {
  name: string;
  meaning: string;
}

export interface UIStrings {
  /** native language name shown in the switcher */
  langName: string;
  title: string;
  subtitle: string;
  intro: string;
  disclaimer: string;
  viewFront: string;
  viewBack: string;
  viewSide: string;
  viewFace: string;
  viewProfile: string;
  selectPrompt: string;
  searchPlaceholder: string;
  noResults: string;
  skinButton: string;
  close: string;
  partsInRegion: string;
  language: string;
}

export interface Locale {
  /** BCP-47-ish code, also the key in the registry */
  code: string;
  ui: UIStrings;
  /** regionId -> label */
  regions: Record<string, string>;
  /** groupId -> label */
  groups: Record<string, string>;
  /** partId -> { name, meaning } */
  parts: Record<string, PartContent>;
}
