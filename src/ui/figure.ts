// Renders the body figure as a real anatomical image (from the project's images/
// folder) overlaid with a layer of pulsing markers — one per clickable region.
// Marker positions are normalized (percent of the image box, 0–100), so the same
// coordinates work for both genders, which share the same upright pose.

import type { ViewName, Gender } from "../data/model";

export type { Gender };

// Vite resolves these to hashed asset URLs at build time. The images live in the
// project-root `images/` folder (outside src), where the user dropped them. Only
// the views the UI actually renders are globbed, so the unused all_views/outline
// sheets aren't bundled into the deploy.
const FILES = import.meta.glob(
  [
    "../../images/*_front.svg",
    "../../images/*_back.svg",
    "../../images/*_side.svg",
  ],
  { eager: true, query: "?url", import: "default" },
) as Record<string, string>;

export function figureSrc(gender: Gender, view: ViewName): string {
  return FILES[`../../images/${gender}_${view}.svg`] ?? "";
}

interface Marker {
  region: string;
  /** when set, the marker targets a specific part inside the region */
  part?: string;
  /** percent of the image box width / height (0–100) */
  x: number;
  y: number;
}

/** A single centered marker. */
const one = (region: string, x: number, y: number): Marker => ({ region, x, y });
/** A marker for a specific part within a region (opens the region + highlights it). */
const part = (region: string, partId: string, x: number, y: number): Marker => ({
  region,
  part: partId,
  x,
  y,
});
/** A symmetric pair (left + mirrored right); both markers open the same region. */
const pair = (region: string, x: number, y: number): Marker[] => [
  { region, x, y },
  { region, x: 100 - x, y },
];

const FRONT: Marker[] = [
  one("head", 50, 6.5),
  one("neck", 50, 14),
  ...pair("shoulders", 33, 18),
  ...pair("chest", 41, 25),
  one("abdomen", 50, 34),
  one("pelvis", 50, 43),
  ...pair("arms", 22, 30),
  ...pair("elbows", 16, 40),
  ...pair("forearms", 15, 45),
  ...pair("wrists", 15, 50),
  ...pair("hands", 15, 54),
  ...pair("fingers", 15, 58),
  ...pair("thighs", 40, 55),
  ...pair("knees", 43, 70),
  ...pair("lowerlegs", 43, 80),
  ...pair("ankles", 45, 91),
  ...pair("feet", 46, 96),
];

const BACK: Marker[] = [
  one("head", 50, 6.5),
  ...pair("shoulders", 33, 18),
  ...pair("shoulderBlades", 40, 24),
  one("back", 50, 29),
  one("spine", 50, 36),
  one("sacrum", 50, 44),
  ...pair("buttocks", 43, 49),
  part("buttocks", "anus", 50, 51),
  ...pair("arms", 22, 30),
  ...pair("elbows", 16, 40),
  ...pair("forearms", 15, 45),
  ...pair("wrists", 15, 50),
  ...pair("hands", 15, 54),
  ...pair("fingers", 15, 58),
  ...pair("thighs", 40, 56),
  ...pair("knees", 43, 71),
  ...pair("lowerlegs", 43, 80),
  ...pair("ankles", 45, 91),
  ...pair("feet", 46, 96),
];

// Profile view: image is a right-facing silhouette (face → right, back → left),
// so it's narrow — front parts sit slightly right of center, back parts left.
const SIDE: Marker[] = [
  one("head", 52, 6.5),
  one("neck", 49, 13.5),
  one("shoulders", 47, 18),
  one("chest", 62, 24),
  one("back", 38, 27),
  one("abdomen", 60, 34),
  one("spine", 38, 35),
  one("pelvis", 52, 43),
  one("buttocks", 36, 47),
  part("buttocks", "anus", 41, 50),
  one("arms", 52, 30),
  one("elbows", 53, 40),
  one("hands", 54, 52),
  one("thighs", 50, 56),
  one("knees", 51, 70),
  one("lowerlegs", 49, 80),
  one("ankles", 50, 91),
  one("feet", 58, 96),
];

function markersFor(view: ViewName): Marker[] {
  if (view === "front") return FRONT;
  if (view === "back") return BACK;
  return SIDE;
}

/**
 * Render the figure for a view + gender. Each marker carries `data-region` so the
 * app can wire up clicks and fill in its localized tooltip after render.
 */
export function renderFigure(view: ViewName, gender: Gender): string {
  const dots = markersFor(view)
    .map(
      (m) => `
      <button class="marker${m.part ? " marker-part" : ""}" type="button"
              data-region="${m.region}"${m.part ? ` data-part="${m.part}"` : ""}
              style="left:${m.x}%;top:${m.y}%" aria-label="${m.part ?? m.region}">
        <span class="dot" aria-hidden="true"></span>
        <span class="tip" role="tooltip"></span>
      </button>`,
    )
    .join("");

  return `
    <div class="figure">
      <img class="figure-img" src="${figureSrc(gender, view)}"
           alt="${gender} ${view}" draggable="false" />
      <div class="markers">${dots}</div>
    </div>`;
}
