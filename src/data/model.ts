// Language-neutral structural model of the body map.
// All human-readable text (names, meanings, region/group labels) lives in the
// locale files keyed by these stable ids. This file only describes structure
// and geometry, so it never changes when we add a language.

export type ViewName = "front" | "back" | "side" | "face" | "faceProfile";
export type Gender = "male" | "female";

export interface RegionDef {
  /** stable id, referenced by parts and by locale.regions */
  id: string;
  /** on which body views this region is clickable */
  views: ViewName[];
}

export interface PartDef {
  /** stable id, referenced by locale.parts */
  id: string;
  /** which region this part belongs to */
  region: string;
  /** optional sub-cluster used to group long region panels (e.g. head) */
  group?: string;
  /** anatomically sex-specific part; when absent the part is shown for both */
  gender?: Gender;
}

/** Regions in display order. `skin` is whole-body, reached via a button. */
export const REGIONS: RegionDef[] = [
  { id: "head", views: ["front", "back", "side", "face", "faceProfile"] },
  { id: "neck", views: ["front", "side", "face", "faceProfile"] },
  { id: "shoulders", views: ["front", "back", "side"] },
  { id: "chest", views: ["front", "side"] },
  { id: "arms", views: ["front", "back", "side"] },
  { id: "elbows", views: ["front", "back", "side"] },
  { id: "forearms", views: ["front", "back"] },
  { id: "wrists", views: ["front", "back"] },
  { id: "hands", views: ["front", "back", "side"] },
  { id: "fingers", views: ["front", "back"] },
  { id: "abdomen", views: ["front", "side"] },
  { id: "pelvis", views: ["front", "side"] },
  { id: "thighs", views: ["front", "back", "side"] },
  { id: "knees", views: ["front", "side"] },
  { id: "lowerlegs", views: ["front", "back", "side"] },
  { id: "ankles", views: ["front", "back", "side"] },
  { id: "feet", views: ["front", "back", "side"] },
  { id: "back", views: ["back", "side"] },
  { id: "shoulderBlades", views: ["back"] },
  { id: "spine", views: ["back", "side"] },
  { id: "sacrum", views: ["back"] },
  { id: "buttocks", views: ["back", "side"] },
  { id: "skin", views: [] },
];

/** Sub-cluster ids used inside the `head` region panel (and for grouping). */
export const GROUPS = [
  "skull",
  "face",
  "eyes",
  "nose",
  "mouth",
  "ears",
  "cheeksJaw",
  "hair",
  "expression",
] as const;

export const PARTS: PartDef[] = [
  // ── HEAD ────────────────────────────────────────────────────────────────
  { id: "skullCrown", region: "head", group: "skull" },
  { id: "skullParietal", region: "head", group: "skull" },
  { id: "skullOcciput", region: "head", group: "skull" },
  { id: "skullFrontal", region: "head", group: "skull" },
  { id: "forehead", region: "head", group: "face" },
  { id: "head", region: "head", group: "face" },
  { id: "face", region: "head", group: "face" },
  { id: "eyes", region: "head", group: "eyes" },
  { id: "pupils", region: "head", group: "eyes" },
  { id: "eyelids", region: "head", group: "eyes" },
  { id: "eyelashes", region: "head", group: "eyes" },
  { id: "eyebrows", region: "head", group: "eyes" },
  { id: "gaze", region: "head", group: "expression" },
  { id: "nose", region: "head", group: "nose" },
  { id: "nostrils", region: "head", group: "nose" },
  { id: "mouth", region: "head", group: "mouth" },
  { id: "teeth", region: "head", group: "mouth" },
  { id: "tongue", region: "head", group: "mouth" },
  { id: "ears", region: "head", group: "ears" },
  { id: "earlobe", region: "head", group: "ears" },
  { id: "sideburns", region: "head", group: "ears" },
  { id: "cheeks", region: "head", group: "cheeksJaw" },
  { id: "chin", region: "head", group: "cheeksJaw" },
  { id: "jaws", region: "head", group: "cheeksJaw" },
  { id: "beard", region: "head", group: "cheeksJaw" },
  { id: "mustache", region: "head", group: "cheeksJaw" },
  { id: "hair", region: "head", group: "hair" },
  { id: "voice", region: "head", group: "expression" },

  // ── NECK ────────────────────────────────────────────────────────────────
  { id: "throat", region: "neck" },
  { id: "neck", region: "neck" },
  { id: "cervicalVertebrae", region: "neck" },

  // ── SHOULDERS ───────────────────────────────────────────────────────────
  { id: "shoulders", region: "shoulders" },

  // ── CHEST ───────────────────────────────────────────────────────────────
  { id: "chestPlural", region: "chest" },
  { id: "breast", region: "chest" },
  { id: "sternum", region: "chest" },
  { id: "nipples", region: "chest" },
  { id: "torso", region: "chest" },
  { id: "solarPlexus", region: "chest" },

  // ── ARMS ────────────────────────────────────────────────────────────────
  { id: "armsOverall", region: "arms" },
  { id: "biceps", region: "arms" },
  { id: "armpits", region: "arms" },

  // ── ELBOWS / FOREARMS / WRISTS ──────────────────────────────────────────
  { id: "elbows", region: "elbows" },
  { id: "forearms", region: "forearms" },
  { id: "wrists", region: "wrists" },

  // ── HANDS ───────────────────────────────────────────────────────────────
  { id: "handsComm", region: "hands" },
  { id: "palms", region: "hands" },
  { id: "backOfHand", region: "hands" },

  // ── FINGERS ─────────────────────────────────────────────────────────────
  { id: "fingersHands", region: "fingers" },
  { id: "thumbs", region: "fingers" },
  { id: "indexFingers", region: "fingers" },
  { id: "middleFingers", region: "fingers" },
  { id: "ringFingers", region: "fingers" },
  { id: "littleFingers", region: "fingers" },
  { id: "nails", region: "fingers" },
  { id: "fingertips", region: "fingers" },

  // ── ABDOMEN ─────────────────────────────────────────────────────────────
  { id: "belly", region: "abdomen" },
  { id: "lowerAbdomen", region: "abdomen" },
  { id: "navel", region: "abdomen" },
  { id: "waist", region: "abdomen" },

  // ── PELVIS ──────────────────────────────────────────────────────────────
  { id: "pelvisBone", region: "pelvis" },
  { id: "pubis", region: "pelvis" },
  { id: "groin", region: "pelvis" },
  { id: "hip", region: "pelvis" },
  { id: "flanks", region: "pelvis" },
  { id: "genitals", region: "pelvis" },
  { id: "penis", region: "pelvis", gender: "male" },
  { id: "testicles", region: "pelvis", gender: "male" },
  { id: "vagina", region: "pelvis", gender: "female" },
  { id: "clitoris", region: "pelvis", gender: "female" },
  { id: "perineum", region: "pelvis" },

  // ── THIGHS / KNEES ──────────────────────────────────────────────────────
  { id: "thighs", region: "thighs" },
  { id: "legs", region: "thighs" },
  { id: "knees", region: "knees" },

  // ── LOWER LEGS / ANKLES ─────────────────────────────────────────────────
  { id: "shins", region: "lowerlegs" },
  { id: "calves", region: "lowerlegs" },
  { id: "shinMuscles", region: "lowerlegs" },
  { id: "ankles", region: "ankles" },

  // ── FEET ────────────────────────────────────────────────────────────────
  { id: "heels", region: "feet" },
  { id: "footArch", region: "feet" },
  { id: "footInstep", region: "feet" },
  { id: "toes", region: "feet" },

  // ── BACK ────────────────────────────────────────────────────────────────
  { id: "back", region: "back" },
  { id: "shoulderBlades", region: "shoulderBlades" },
  { id: "spine", region: "spine" },
  { id: "vertebrae", region: "spine" },
  { id: "lumbar", region: "spine" },
  { id: "lowerBack", region: "spine" },
  { id: "sacrum", region: "sacrum" },
  { id: "coccyx", region: "sacrum" },
  { id: "buttocks", region: "buttocks" },
  { id: "buttCrack", region: "buttocks" },
  { id: "anus", region: "buttocks" },

  // ── SKIN / WHOLE BODY ───────────────────────────────────────────────────
  { id: "skin", region: "skin" },
  { id: "bodyHair", region: "skin" },
];

/** All part ids — used by locale files for completeness checks. */
export const PART_IDS = PARTS.map((p) => p.id);

/** Whether a part should be shown for the given gender (universal parts always). */
export function partMatchesGender(part: PartDef, gender?: Gender): boolean {
  return !part.gender || !gender || part.gender === gender;
}

export function partsForRegion(regionId: string, gender?: Gender): PartDef[] {
  return PARTS.filter(
    (p) => p.region === regionId && partMatchesGender(p, gender),
  );
}
