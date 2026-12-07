import { CULL_MARGIN, FOCUS_X, INTRO_EXIT, PARALLAX, SHORE, STAGE, STAGE_VIEW, STORY_SCROLL, STORY_SECTION } from "./constant";

export type Point = { x: number; y: number };

type Size = { width: number; height: number };

type Box = Point & Size;

/** A view box: the region of the world the stage SVG shows. */
export type ViewBox = Box;

/** One decimal place, normalising -0 to 0 so output strings are stable. */
const round1 = (value: number) => Math.round(value * 10) / 10 || 0;

/** Three decimal places, for fractions and camera positions. */
const round3 = (value: number) => Math.round(value * 1000) / 1000 || 0;

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

/** Ease-in-out sine: pans start and settle gently. */
const easeInOutSine = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2;

type WaveOptions = {
  from: number;
  to: number;
  y: number;
  amplitude: number;
  wavelength: number;
};

/** A gentle horizontal wave as an SVG path, used for soil strata and water lines. */
export function buildWavePath({ from, to, y, amplitude, wavelength }: WaveOptions): string {
  const half = wavelength / 2;
  let d = `M${round1(from)} ${round1(y)}`;
  let direction = -1;
  for (let x = from; x < to; x += half) {
    const end = Math.min(x + half, to);
    d += ` Q${round1(x + (end - x) / 2)} ${round1(y + amplitude * direction)} ${round1(end)} ${round1(y)}`;
    direction *= -1;
  }
  return d;
}

/** Small deterministic PRNG (mulberry32) so scattered details render identically on server and client. */
function createRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** `count` points spread inside `box`, the same every time for a given seed. */
export function scatterPoints(count: number, box: Box, seed: number): Point[] {
  const random = createRandom(seed);
  return Array.from({ length: count }, () => ({
    x: round1(box.x + random() * box.width),
    y: round1(box.y + random() * box.height),
  }));
}

/** Points evenly around an ellipse, for veins, spikes and rays. */
export function pointsOnEllipse(count: number, rx: number, ry: number, offset = 0): Point[] {
  return Array.from({ length: count }, (_, index) => {
    const angle = offset + (index / count) * Math.PI * 2;
    return { x: round1(Math.cos(angle) * rx), y: round1(Math.sin(angle) * ry) };
  });
}

type StageRect = Pick<DOMRect, "left" | "top" | "width" | "height">;

/**
 * Maps a pointer position to view-box coordinates. The stage SVG uses
 * preserveAspectRatio="xMidYMid slice", so the view box is scaled to cover and centred.
 * Before layout (an empty rect) there is no scale to invert, so the view box centre is used.
 */
export function toStagePoint(clientX: number, clientY: number, rect: StageRect, viewBox: ViewBox): Point {
  const scale = Math.max(rect.width / viewBox.width, rect.height / viewBox.height);
  if (!(scale > 0)) return { x: round1(viewBox.x + viewBox.width / 2), y: round1(viewBox.y + viewBox.height / 2) };
  const offsetX = (rect.width - viewBox.width * scale) / 2;
  const offsetY = (rect.height - viewBox.height * scale) / 2;
  return {
    x: round1(viewBox.x + (clientX - rect.left - offsetX) / scale),
    y: round1(viewBox.y + (clientY - rect.top - offsetY) / scale),
  };
}

export type StageView = {
  viewBox: ViewBox;
  /** Camera position of the opening frame, left of Bloom so the headline sits over calm water. */
  introCamera: number;
};

/**
 * Frames the world for a screen: the view keeps a fixed bottom edge and fills the screen's
 * aspect ratio without letterboxing, with the camera's focus at a set share of its width. Wide screens see a panorama; tall screens see more sky.
 * `isWide` says whether the copy is laid out side by side (STORY_WIDE_QUERY), which moves the focus clear of the caption card.
 * Before the stage is measured (zero size) a typical desktop screen is assumed.
 */
export function getStageView(screen: Size, isWide: boolean): StageView {
  const { width, height } = screen.width > 0 && screen.height > 0 ? screen : STAGE_VIEW.fallback;
  const aspect = width / height;
  const viewWidth = Math.max(STAGE_VIEW.minWidth, aspect * STAGE_VIEW.baseHeight);
  const viewHeight = viewWidth / aspect;
  const top = STAGE_VIEW.bottom - viewHeight;
  const anchor = isWide ? STAGE_VIEW.introAnchor.wide : STAGE_VIEW.introAnchor.stacked;
  const focusShare = isWide ? STAGE_VIEW.focusShare.wide : STAGE_VIEW.focusShare.stacked;
  // At camera c, world x = 0 sits at (focusShare · viewWidth − FOCUS_X − c · stage width) along the view: solve for the anchor.
  const introCamera = (viewWidth * (focusShare - anchor) - FOCUS_X) / STAGE.width;
  return {
    viewBox: { x: round1(FOCUS_X - viewWidth * focusShare), y: round1(top), width: round1(viewWidth), height: round1(viewHeight) },
    introCamera: round3(Math.min(introCamera, 0)),
  };
}

type ViewFraming = Record<"bottom" | "baseHeight" | "minWidth", number>;

/**
 * The waterline's distance from the top of the stage as a CSS length, so copy can be laid out
 * around it before anything is measured: a fixed share of the height on wide screens, and
 * (height − k·width) once the view is held at its minimum width on tall ones.
 */
export function getHorizonCss(framing: ViewFraming = STAGE_VIEW): string {
  const wideShare = ((STAGE.surfaceY - (framing.bottom - framing.baseHeight)) / framing.baseHeight) * 100;
  const tallOffset = ((framing.bottom - STAGE.surfaceY) / framing.minWidth) * 100;
  return `max(${round3(wideShare)}%, 100% - ${round3(tallOffset)}vw)`;
}

type Pacing = Record<keyof typeof STORY_SCROLL, number>;

export type CameraStops = {
  /** Scroll progress (0…1) of each keyframe. */
  progress: number[];
  /** Camera position at each keyframe. */
  camera: number[];
  /** Scroll progress at which each chapter has settled, for jumping straight to it. */
  anchors: number[];
  /** Total scroll length, in the pacing's relative units. */
  length: number;
};

/**
 * Piecewise scroll → camera keyframes: hold on the intro, then for each chapter a pan to its
 * focus followed by a hold, so the camera rests while its caption is read. `travel` scales each
 * chapter's pan (default 1), so a long journey can take more scroll than a step next door.
 */
export function buildCameraStops(
  introCamera: number,
  chapterFocus: readonly number[],
  pacing: Pacing = STORY_SCROLL,
  travel: readonly number[] = [],
): CameraStops {
  const marks: Array<[number, number]> = [
    [0, introCamera],
    [pacing.introHold, introCamera],
  ];
  const holdStarts: number[] = [];
  let distance = pacing.introHold;
  chapterFocus.forEach((focus, index) => {
    distance += pacing.travel * (travel[index] ?? 1);
    marks.push([distance, focus]);
    holdStarts.push(distance);
    distance += pacing.hold + (index === chapterFocus.length - 1 ? pacing.outro : 0);
    marks.push([distance, focus]);
  });
  return {
    progress: marks.map(([at]) => at / distance),
    camera: marks.map(([, camera]) => camera),
    anchors: holdStarts.map((start) => (start + pacing.hold * pacing.anchor) / distance),
    length: distance,
  };
}

/** Height of the pinned section for a scroll length: one screen to pin, plus a fixed stretch of scroll per unit. */
export function getStoryHeight(length: number, svhPerUnit: number = STORY_SECTION.svhPerUnit): string {
  return `${round1(100 + length * svhPerUnit)}svh`;
}

/** Camera position for a scroll progress, easing in and out of every hold. */
export function getCameraAtProgress(progress: number, stops: CameraStops): number {
  const { progress: at, camera } = stops;
  const p = clamp(progress, 0, 1);
  for (let index = 1; index < at.length; index++) {
    if (p <= at[index]) {
      const span = at[index] - at[index - 1];
      const t = span > 0 ? (p - at[index - 1]) / span : 1;
      return camera[index - 1] + (camera[index] - camera[index - 1]) * easeInOutSine(t);
    }
  }
  return camera[camera.length - 1] ?? 0;
}

/** The chapter whose resting focus the camera is closest to (the earlier one on a tie). */
export function getActiveChapter(camera: number, chapterFocus: readonly number[]): number {
  return chapterFocus.reduce(
    (closest, focus, index) => (Math.abs(camera - focus) < Math.abs(camera - chapterFocus[closest]) ? index : closest),
    0,
  );
}

/** How far the opening copy has left (0 = fully shown, 1 = gone), from the camera's way into the first pan. */
export function getIntroExit(camera: number, introCamera: number): number {
  if (introCamera >= 0) return camera > introCamera ? 1 : 0;
  const travelled = (camera - introCamera) / -introCamera;
  return round3(clamp(travelled / INTRO_EXIT.end, 0, 1));
}

type SectionBox = { top: number; height: number };

/** Window scroll position at which a chapter has settled, for a section pinned from "start start" to "end end". */
export function getChapterScrollTop(index: number, stops: CameraStops, section: SectionBox, viewportHeight: number): number {
  const anchor = stops.anchors[clamp(index, 0, stops.anchors.length - 1)] ?? 0;
  return Math.round(section.top + anchor * Math.max(section.height - viewportHeight, 0));
}

type Milestone = { at: number; message: string };

/** The highest milestone reached, or null before the first. */
export function getReachedMilestone(count: number, milestones: readonly Milestone[]): Milestone | null {
  let reached: Milestone | null = null;
  for (const milestone of milestones) {
    if (count >= milestone.at) reached = milestone;
  }
  return reached;
}

/** Camera-keyed values: `values[i]` holds when the camera is at `stops[i]`. */
export type Keyframes<T> = { stops: readonly number[]; values: readonly T[] };

/**
 * Slots extra keyframes into a camera-keyed track in camera order, so the voyage's night joins the chapters'
 * own sky without moving any of theirs. A stop without a value (or a value without a stop) is dropped.
 */
export function mergeKeyframes<T>(base: Keyframes<T>, extra: Keyframes<T>): { stops: number[]; values: T[] } {
  const pairs = [base, extra].flatMap(({ stops, values }) =>
    values.slice(0, stops.length).map((value, index) => ({ stop: stops[index], value })),
  );
  pairs.sort((a, b) => a.stop - b.stop);
  return { stops: pairs.map(({ stop }) => stop), values: pairs.map(({ value }) => value) };
}

/** A stretch of one of the stage's layers, in that layer's own x units, and how fast the layer pans relative to the world. */
export type CullRange = { from: number; to: number; parallax: number };

/**
 * Whether any of a layer's stretch is on screen, or within `margin` of it, at a camera position. A layer pans
 * `parallax` times as fast as the world, so at camera c it is shifted left by c · stage width · parallax.
 */
export function isRangeInView(
  { from, to, parallax }: CullRange,
  camera: number,
  view: Pick<ViewBox, "x" | "width">,
  margin: number = CULL_MARGIN,
): boolean {
  const shift = camera * STAGE.width * parallax;
  return to - shift >= view.x - margin && from - shift <= view.x + view.width + margin;
}

export type Surface = "pond" | "land" | "sea";

export type ForegroundKind = "reed" | "grass" | "swell";

type Shores = Record<keyof typeof SHORE, number>;

/** What lies at a point along the world's waterline: the pond, dry land, or the open sea between the two ports. */
export function getSurfaceAt(x: number, shore: Shores = SHORE): Surface {
  if (x < shore.pond) return "pond";
  if (x >= shore.harbour && x < shore.quay) return "sea";
  return "land";
}

/**
 * The stretch of the world a near-layer point passes in front of while it is on screen. The near layer pans
 * `parallax` times as fast as the world, so at view x `v` it covers world x = (x + v · (parallax − 1)) / parallax.
 */
export function getForegroundSweep(x: number, view: Pick<ViewBox, "x" | "width">, parallax: number = PARALLAX.fore): [number, number] {
  const behind = (viewX: number) => round1((x + viewX * (parallax - 1)) / parallax);
  return [behind(view.x), behind(view.x + view.width)];
}

const FOREGROUND_KINDS: Record<Surface, ForegroundKind> = { pond: "reed", land: "grass", sea: "swell" };

/** Reeds by the pond, grass on land, a swell at sea: by what a near-layer clump passes as it crosses the camera's focus. */
export function getForegroundKind(x: number, shore: Shores = SHORE, parallax: number = PARALLAX.fore): ForegroundKind {
  const [behind] = getForegroundSweep(x, { x: FOCUS_X, width: 0 }, parallax);
  return FOREGROUND_KINDS[getSurfaceAt(behind, shore)];
}
