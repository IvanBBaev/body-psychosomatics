// Renders the body figure as a real anatomical image (from the project's images/
// folder) overlaid with a layer of pulsing markers. Marker positions are
// normalized (percent of the image box, 0–100), so the same coordinates work for
// both genders, which share the same pose. Most markers target a specific PART of
// the table; clicking one opens its region panel with that part highlighted. The
// "face" / "faceProfile" views use zoomed face images so the ~30 facial parts each
// get their own marker.

import {
  PARTS,
  partMatchesGender,
  type ViewName,
  type Gender,
} from "../data/model";

export type { Gender };

// Vite resolves these to hashed asset URLs at build time. The images live in the
// project-root `images/` folder (outside src), where the user dropped them. Only
// the views the UI actually renders are globbed (unused all_views/outline sheets
// stay out of the bundle). `*_front.svg` also covers `*_face_front.svg`.
const FILES = import.meta.glob(
  [
    "../../images/*_front.svg",
    "../../images/*_back.svg",
    "../../images/*_side.svg",
    "../../images/*_profile.svg",
  ],
  { eager: true, query: "?url", import: "default" },
) as Record<string, string>;

// view → image filename suffix
const VIEW_FILE: Record<ViewName, string> = {
  front: "front",
  back: "back",
  side: "side",
  face: "face_front",
  faceProfile: "face_profile",
};

export function figureSrc(gender: Gender, view: ViewName): string {
  return FILES[`../../images/${gender}_${VIEW_FILE[view]}.svg`] ?? "";
}

interface Marker {
  region: string;
  /** when set, the marker targets a specific part inside the region */
  part?: string;
  /** percent of the image box width / height (0–100) */
  x: number;
  y: number;
}

/** A region-level marker (tooltip shows the region + parts preview). */
const one = (region: string, x: number, y: number): Marker => ({ region, x, y });
/** A part-level marker (tooltip shows the part's name + meaning). */
const part = (region: string, partId: string, x: number, y: number): Marker => ({
  region,
  part: partId,
  x,
  y,
});
/** A symmetric pair of part markers (e.g. both nipples). */
const partPair = (
  region: string,
  partId: string,
  x: number,
  y: number,
): Marker[] => [
  { region, part: partId, x, y },
  { region, part: partId, x: 100 - x, y },
];

// ── FRONT (body) ───────────────────────────────────────────────────────────
const FRONT: Marker[] = [
  one("head", 50, 6.5),
  part("neck", "throat", 50, 13.5),
  part("neck", "neck", 45, 15),
  ...partPair("shoulders", "shoulders", 33, 18),
  ...partPair("chest", "armpits", 28, 22),
  part("chest", "chestPlural", 50, 21.5),
  ...partPair("chest", "breast", 40, 24.5),
  part("chest", "sternum", 50, 25.5),
  ...partPair("chest", "nipples", 40, 26.5),
  part("chest", "torso", 58, 29),
  part("chest", "solarPlexus", 50, 30.5),
  ...partPair("arms", "armsOverall", 20, 31),
  ...partPair("arms", "biceps", 22, 28),
  ...partPair("elbows", "elbows", 16, 40),
  ...partPair("forearms", "forearms", 15, 45),
  ...partPair("wrists", "wrists", 15, 50),
  ...partPair("hands", "handsComm", 15, 54),
  ...partPair("hands", "palms", 16, 55.5),
  ...partPair("fingers", "thumbs", 12, 56),
  ...partPair("fingers", "fingersHands", 14, 58),
  ...partPair("fingers", "indexFingers", 13, 60),
  ...partPair("fingers", "middleFingers", 14.5, 61),
  ...partPair("fingers", "ringFingers", 16, 60.5),
  ...partPair("fingers", "littleFingers", 17.5, 59.5),
  ...partPair("fingers", "fingertips", 15.5, 62),
  part("abdomen", "belly", 50, 34),
  part("abdomen", "navel", 50, 36.5),
  part("abdomen", "lowerAbdomen", 50, 39.5),
  ...partPair("abdomen", "waist", 41, 35),
  ...partPair("pelvis", "flanks", 36, 38),
  part("pelvis", "pelvisBone", 50, 42.5),
  ...partPair("pelvis", "hip", 38, 42),
  ...partPair("pelvis", "groin", 45, 44.5),
  part("pelvis", "pubis", 50, 45.5),
  part("pelvis", "genitals", 50, 46.5),
  part("pelvis", "penis", 50, 47.5),
  part("pelvis", "testicles", 47, 48.5),
  part("pelvis", "vagina", 50, 47.5),
  part("pelvis", "clitoris", 50, 46),
  part("pelvis", "perineum", 53, 49),
  ...partPair("thighs", "thighs", 40, 55),
  ...partPair("thighs", "legs", 42, 60),
  ...partPair("knees", "knees", 43, 70),
  ...partPair("lowerlegs", "shinMuscles", 41, 78),
  ...partPair("lowerlegs", "shins", 44, 81),
  ...partPair("ankles", "ankles", 45, 91),
  ...partPair("feet", "footInstep", 46, 95),
  ...partPair("feet", "footArch", 48, 94),
  ...partPair("feet", "toes", 47, 97.5),
];

// ── BACK (body) ────────────────────────────────────────────────────────────
const BACK: Marker[] = [
  one("head", 50, 6.5),
  part("neck", "cervicalVertebrae", 50, 13.5),
  ...partPair("shoulders", "shoulders", 33, 18),
  ...partPair("shoulderBlades", "shoulderBlades", 40, 24),
  part("back", "back", 58, 29),
  part("spine", "vertebrae", 50, 27),
  part("spine", "spine", 50, 33),
  part("spine", "lumbar", 50, 39),
  part("spine", "lowerBack", 43, 41),
  part("sacrum", "sacrum", 50, 45),
  part("sacrum", "coccyx", 50, 47.5),
  ...partPair("buttocks", "buttocks", 43, 49),
  part("buttocks", "buttCrack", 50, 49),
  part("buttocks", "anus", 50, 51),
  ...partPair("arms", "armsOverall", 20, 31),
  ...partPair("arms", "biceps", 22, 29),
  ...partPair("elbows", "elbows", 16, 40),
  ...partPair("forearms", "forearms", 15, 45),
  ...partPair("wrists", "wrists", 15, 50),
  ...partPair("hands", "backOfHand", 15, 54),
  ...partPair("hands", "handsComm", 16, 56),
  ...partPair("fingers", "fingersHands", 15, 58),
  ...partPair("fingers", "nails", 15, 60),
  ...partPair("thighs", "thighs", 40, 56),
  ...partPair("thighs", "legs", 42, 61),
  ...partPair("knees", "knees", 43, 71),
  ...partPair("lowerlegs", "calves", 43, 80),
  ...partPair("ankles", "ankles", 45, 91),
  ...partPair("feet", "heels", 46, 95),
];

// ── SIDE (body profile, faces right; front parts right, back parts left) ─────
const SIDE: Marker[] = [
  one("head", 52, 6.5),
  part("neck", "throat", 53, 13),
  part("neck", "neck", 45, 14),
  part("neck", "cervicalVertebrae", 39, 14.5),
  part("shoulders", "shoulders", 47, 18),
  part("chest", "breast", 62, 24),
  part("chest", "nipples", 64, 25),
  part("chest", "sternum", 56, 25),
  part("chest", "torso", 54, 30),
  part("chest", "solarPlexus", 58, 31),
  part("back", "back", 38, 27),
  part("spine", "spine", 37, 33),
  part("spine", "lumbar", 38, 40),
  part("abdomen", "belly", 60, 34),
  part("abdomen", "navel", 62, 36),
  part("abdomen", "waist", 40, 36),
  part("pelvis", "pelvisBone", 50, 43),
  part("pelvis", "pubis", 58, 46),
  part("pelvis", "genitals", 56, 47),
  part("pelvis", "hip", 41, 42),
  part("pelvis", "perineum", 47, 49),
  part("buttocks", "buttocks", 36, 47),
  part("buttocks", "anus", 41, 50),
  part("arms", "armsOverall", 52, 30),
  part("arms", "biceps", 53, 28),
  part("elbows", "elbows", 53, 40),
  part("forearms", "forearms", 53, 45),
  part("hands", "handsComm", 54, 52),
  part("thighs", "thighs", 50, 56),
  part("thighs", "legs", 51, 61),
  part("knees", "knees", 51, 70),
  part("lowerlegs", "calves", 45, 80),
  part("lowerlegs", "shins", 54, 81),
  part("ankles", "ankles", 50, 91),
  part("feet", "footInstep", 56, 95),
  part("feet", "heels", 41, 95),
  part("feet", "toes", 61, 96),
];

// Faces differ in proportion between the two figures (the female face sits lower
// and narrower in its frame), so the facial coordinates are tuned per gender.

// ── MALE FACE (front) ────────────────────────────────────────────────────────
const FACE_M: Marker[] = [
  part("head", "skullCrown", 50, 7),
  part("head", "hair", 50, 13),
  ...partPair("head", "skullParietal", 31, 15),
  part("head", "skullFrontal", 50, 22),
  part("head", "forehead", 44, 27),
  part("head", "head", 56, 27),
  ...partPair("head", "eyebrows", 40, 33),
  ...partPair("head", "eyelids", 40, 35.5),
  ...partPair("head", "eyes", 38, 37),
  ...partPair("head", "pupils", 41, 37),
  ...partPair("head", "eyelashes", 43, 38.5),
  part("head", "gaze", 50, 35),
  part("head", "nose", 50, 45),
  ...partPair("head", "nostrils", 46.5, 48),
  ...partPair("head", "cheeks", 32, 50),
  part("head", "mustache", 50, 54),
  part("head", "mouth", 50, 57),
  part("head", "teeth", 45.5, 57),
  part("head", "tongue", 53, 59),
  part("head", "chin", 50, 69),
  ...partPair("head", "jaws", 30, 61),
  part("head", "beard", 42, 66),
  ...partPair("head", "sideburns", 27, 38),
  ...partPair("head", "ears", 21, 41),
  ...partPair("head", "earlobe", 22, 47),
  part("head", "face", 60, 46),
  part("head", "voice", 54, 84),
  part("neck", "throat", 50, 87),
  part("neck", "neck", 43, 85),
];

// ── FEMALE FACE (front) — features ~5–7% lower, slightly narrower ────────────
const FACE_F: Marker[] = [
  part("head", "skullCrown", 50, 6),
  part("head", "hair", 50, 13),
  ...partPair("head", "skullParietal", 33, 15),
  part("head", "skullFrontal", 50, 26),
  part("head", "forehead", 45, 31),
  part("head", "head", 55, 31),
  ...partPair("head", "eyebrows", 41, 38),
  ...partPair("head", "eyelids", 41, 40),
  ...partPair("head", "eyes", 39, 42),
  ...partPair("head", "pupils", 42, 42),
  ...partPair("head", "eyelashes", 44, 43.5),
  part("head", "gaze", 50, 41),
  part("head", "nose", 50, 51),
  ...partPair("head", "nostrils", 47, 54),
  ...partPair("head", "cheeks", 35, 56),
  part("head", "mustache", 50, 61),
  part("head", "mouth", 50, 64),
  part("head", "teeth", 46, 64),
  part("head", "tongue", 54, 66),
  part("head", "chin", 50, 76),
  ...partPair("head", "jaws", 34, 63),
  part("head", "beard", 43, 72),
  ...partPair("head", "sideburns", 31, 43),
  ...partPair("head", "ears", 28, 45),
  ...partPair("head", "earlobe", 29, 50),
  part("head", "face", 60, 51),
  part("head", "voice", 54, 88),
  part("neck", "throat", 50, 91),
  part("neck", "neck", 44, 89),
];

// ── MALE FACE PROFILE (faces right; nape/back of head on the left) ───────────
const FACE_PROFILE_M: Marker[] = [
  part("head", "skullCrown", 46, 7),
  part("head", "hair", 40, 13),
  part("head", "skullParietal", 36, 15),
  part("head", "skullOcciput", 22, 25),
  part("head", "skullFrontal", 60, 25),
  part("head", "forehead", 62, 28),
  part("head", "head", 44, 19),
  part("head", "eyebrows", 60, 35),
  part("head", "eyelids", 58, 37),
  part("head", "eyes", 58, 38),
  part("head", "pupils", 60, 38),
  part("head", "eyelashes", 62, 39),
  part("head", "gaze", 66, 38),
  part("head", "nose", 75, 47),
  part("head", "nostrils", 68, 51),
  part("head", "cheeks", 52, 52),
  part("head", "mustache", 67, 57),
  part("head", "mouth", 66, 60),
  part("head", "teeth", 62, 60),
  part("head", "tongue", 58, 61),
  part("head", "chin", 64, 69),
  part("head", "jaws", 40, 59),
  part("head", "beard", 56, 68),
  part("head", "sideburns", 42, 36),
  part("head", "ears", 32, 41),
  part("head", "earlobe", 33, 47),
  part("head", "face", 54, 47),
  part("head", "voice", 46, 84),
  part("neck", "cervicalVertebrae", 26, 68),
  part("neck", "throat", 54, 82),
  part("neck", "neck", 40, 83),
];

// ── FEMALE FACE PROFILE — features a touch lower ─────────────────────────────
const FACE_PROFILE_F: Marker[] = [
  part("head", "skullCrown", 47, 8),
  part("head", "hair", 38, 14),
  part("head", "skullParietal", 40, 16),
  part("head", "skullOcciput", 28, 28),
  part("head", "skullFrontal", 62, 26),
  part("head", "forehead", 64, 30),
  part("head", "head", 45, 20),
  part("head", "eyebrows", 62, 37),
  part("head", "eyelids", 60, 39),
  part("head", "eyes", 60, 40),
  part("head", "pupils", 62, 40),
  part("head", "eyelashes", 64, 41),
  part("head", "gaze", 67, 40),
  part("head", "nose", 74, 50),
  part("head", "nostrils", 69, 53),
  part("head", "cheeks", 54, 53),
  part("head", "mustache", 67, 59),
  part("head", "mouth", 67, 61),
  part("head", "teeth", 63, 61),
  part("head", "tongue", 59, 62),
  part("head", "chin", 64, 68),
  part("head", "jaws", 42, 60),
  part("head", "beard", 57, 68),
  part("head", "sideburns", 44, 38),
  part("head", "ears", 33, 42),
  part("head", "earlobe", 34, 48),
  part("head", "face", 56, 48),
  part("head", "voice", 47, 82),
  part("neck", "cervicalVertebrae", 29, 68),
  part("neck", "throat", 56, 80),
  part("neck", "neck", 43, 81),
];

const PART_BY_ID = new Map(PARTS.map((p) => [p.id, p]));

const BODY: Record<"front" | "back" | "side", Marker[]> = {
  front: FRONT,
  back: BACK,
  side: SIDE,
};

function rawMarkers(view: ViewName, gender: Gender): Marker[] {
  if (view === "face") return gender === "female" ? FACE_F : FACE_M;
  if (view === "faceProfile")
    return gender === "female" ? FACE_PROFILE_F : FACE_PROFILE_M;
  return BODY[view];
}

function markersFor(view: ViewName, gender: Gender): Marker[] {
  return rawMarkers(view, gender).filter((m) => {
    if (!m.part) return true;
    const def = PART_BY_ID.get(m.part);
    return !def || partMatchesGender(def, gender);
  });
}

/**
 * Render the figure for a view + gender. Each marker carries `data-region` (and
 * `data-part` when it targets a specific part) so the app can wire up clicks and
 * fill in its localized tooltip after render.
 */
export function renderFigure(view: ViewName, gender: Gender): string {
  const dots = markersFor(view, gender)
    .map((m) => {
      // markers near the top flip their tooltip below so it isn't clipped
      const below = m.y < 16 ? " tip-below" : "";
      return `
      <button class="marker${m.part ? " marker-part" : ""}${below}" type="button"
              data-region="${m.region}"${m.part ? ` data-part="${m.part}"` : ""}
              style="left:${m.x}%;top:${m.y}%" aria-label="${m.part ?? m.region}">
        <span class="dot" aria-hidden="true"></span>
        <span class="tip" role="tooltip"></span>
      </button>`;
    })
    .join("");

  const isFace = view === "face" || view === "faceProfile";
  return `
    <div class="figure${isFace ? " figure-face" : ""}">
      <img class="figure-img" src="${figureSrc(gender, view)}"
           alt="${gender} ${view}" draggable="false" />
      <div class="markers">${dots}</div>
    </div>`;
}
