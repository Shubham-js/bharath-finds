export const STORY_TEST_IDS = {
  root: "makhana-story",
  stage: "makhana-story-stage",
  intro: "makhana-story-intro",
  chapterRailItem: "makhana-story-chapter",
  caption: "makhana-story-caption",
  popCounter: "makhana-story-pop-counter",
  pop: "makhana-story-pop",
  popCta: "makhana-story-pop-cta",
  skipLink: "makhana-story-skip",
  /** A group of the illustration that is taken out of the render while off screen. */
  cull: "makhana-story-cull",
} as const;

export const STORY_IDS = {
  caption: "makhana-story-caption",
  /** Anchor on the first section after the story: the target of "Skip the story". */
  after: "after-the-story",
} as const;

/** Each chapter is drawn in its own 400×550 stage, placed side by side along the world. */
export const STAGE = {
  width: 400,
  height: 550,
  /** Waterline / ground level shared by every chapter. */
  surfaceY: 340,
} as const;

/** Horizontal extent of the main world layer: a calm prologue left of the pond, the voyage's open sea, then the destination. */
export const WORLD = {
  start: -1300,
  end: 4900,
} as const;

/** Horizontal extent of the far (horizon) layer, which pans at PARALLAX.far so needs less room. */
export const FAR_WORLD = {
  start: -1000,
  end: 2400,
} as const;

/** The destination port: where the open sea meets its quay wall, and the paved ground beyond, a step above the water. */
export const DESTINATION = {
  quayEdge: 3814,
  groundY: 336,
} as const;

/** Where water meets land along the world: the pond's bank, the origin harbour's edge, then the destination quay across the sea. */
export const SHORE = {
  pond: 772,
  harbour: 1772,
  quay: DESTINATION.quayEdge,
} as const;

/**
 * How far off screen (in view units) a culled group must be before it is taken out of the render: half a chapter,
 * so anything drawn past its declared stretch, and the spring's lag behind the scroll, never show a gap.
 */
export const CULL_MARGIN = 200;

/** Layer speeds relative to the main scene while the camera pans. */
export const PARALLAX = {
  far: 0.35,
  fore: 1.25,
} as const;

/** How the full-bleed stage frames the world for any screen shape, in stage units. */
export const STAGE_VIEW = {
  /** Bottom edge of the view: only the deepest soil is cropped. */
  bottom: 546,
  /** Visible height on wide screens; the width follows the screen's aspect ratio. */
  baseHeight: 500,
  /** Narrowest slice of the world; taller (portrait) screens see more sky instead. */
  minWidth: 340,
  /** Screen size assumed before the stage has been measured (server render). */
  fallback: { width: 1440, height: 900 },
  /** Where the Bloom chapter's left edge sits on the first frame, as a fraction of the view width. */
  introAnchor: { wide: 0.47, stacked: 0.96 },
  /** Where the camera's focus sits across the view: right of centre on wide screens, clear of the caption card. */
  focusShare: { wide: 0.56, stacked: 0.5 },
} as const;

/**
 * Screens that get the side-by-side layout: landscape (at least 1.1 : 1) and either desktop-wide (the `lg`
 * breakpoint) or phone-short. The same query as the `story-wide` variant in globals.css, which lays out the
 * copy; this one frames the illustration around it, so the two must stay identical.
 */
export const STORY_WIDE_QUERY =
  "(min-aspect-ratio: 11/10) and (min-width: 64rem), (min-aspect-ratio: 11/10) and (max-height: 31.25rem)";

/** The camera's focus at chapter 0: the centre of the Bloom stage. */
export const FOCUS_X = STAGE.width / 2;

/**
 * Scroll pacing, in relative lengths of scroll: a still opening frame, then for each chapter a
 * pan to it and a hold on it so the caption can be read. The last hold runs on into the outro.
 */
export const STORY_SCROLL = {
  introHold: 0.5,
  travel: 1,
  hold: 0.9,
  outro: 0.5,
  /** Where within a chapter's hold the chapter rail scrolls to (0 = start, 1 = end). */
  anchor: 0.35,
} as const;

/** Softens wheel steps into a glide. Skipped under reduced motion. */
export const CAMERA_SPRING = { stiffness: 140, damping: 30, mass: 0.5 } as const;

/** The opening copy leaves over the first part of the pan from the prologue to Bloom. */
export const INTRO_EXIT = {
  /** Fraction of the first pan by which the intro has fully gone. */
  end: 0.45,
  /** The UI switches from intro to story once the intro is this far out. */
  handover: 0.55,
  /** Upward drift of the intro as it leaves, in px. */
  lift: -56,
} as const;

/** Where each chapter's scene sits along the world, in stage widths: the open sea of the voyage lies between the two ports. */
export const SCENE_SLOTS = [0, 1, 2, 3, 4, 9, 10] as const;

/**
 * Where the camera rests for each chapter, in stage widths (the camera's own units). Roast & pop and the origin port
 * sit a little east and the destination port a little west, so the popper, ship, crane and official stay whole on
 * narrow screens; the long gap between them is the voyage.
 */
export const CHAPTER_FOCUS = [0, 1, 2, 3.04, 4.15, 8.95, 10] as const;

/** Relative scroll length of the pan into each chapter: the voyage across the open sea takes longer. */
export const CHAPTER_TRAVEL = [1, 1, 1, 1, 1, 1.8, 1] as const;

/**
 * The cargo ship leaves the origin dock (chapter `from`) and sails with the camera to the destination quay
 * (chapter `to`), `shipShift` world units east. Its wake shows while under way, fading over `wakeFade` of a stage at either end.
 */
export const VOYAGE = {
  from: 4,
  to: 5,
  shipShift: 1792,
  wakeFade: 0.45,
} as const;

/** Scroll per relative unit of pacing, in svh, on top of the one screen the stage stays pinned for. */
export const STORY_SECTION = {
  svhPerUnit: 46,
} as const;

/** Dawn → noon → dusk at the origin, then a fresh, clear new day at the destination; keyed to the chapter focus. */
export const SKY_TINTS = ["#f4e3d5", "#f2ece2", "#f7f2e8", "#f2e6d8", "#efd3c0", "#e8ece4", "#f1f1e9"];

export const SUN_PATH = {
  x: [316, 298, 200, 106, 86, 314, 270],
  y: [238, 158, 104, 150, 236, 178, 130],
  scale: [0.82, 0.9, 1.08, 0.92, 0.86, 0.88, 0.98],
  rays: [0.2, 0.5, 1, 0.5, 0.15, 0.75, 0.9],
  fill: ["#e7b77d", "#d9b27a", "#d4ae76", "#dca06a", "#e08a5f", "#efc77e", "#e6bd76"],
};

/**
 * A night at sea between the origin's dusk (chapter 5) and the destination's morning (chapter 6). Each track's
 * values sit at `stops`, all strictly inside the voyage, and are slotted between the chapters' own keyframes.
 */
export const VOYAGE_NIGHT = {
  stops: [4.75, 5.3, 5.8, 6.9, 7.4, 7.9, 8.4],
  /** 0 = daylight, 1 = deep night: drives the shade, sun, moon, stars and the ship's lights. */
  darkness: [0.3, 0.75, 1, 1, 0.75, 0.3, 0],
  /** Dusk deepens to a maroon-blue night, then dawn warms back to the destination's day. */
  skyTint: ["#dba493", "#7c5266", "#30253f", "#2b2139", "#6a4760", "#dfa78f", "#f0dccb"],
  /** The sun sets west, passes beneath the horizon, and rises again in the east. */
  sun: {
    x: [76, 62, 40, 360, 350, 330, 318],
    y: [268, 306, 430, 430, 360, 262, 206],
    scale: [0.88, 0.92, 0.92, 0.92, 0.94, 0.92, 0.9],
    rays: [0.08, 0, 0, 0, 0, 0.3, 0.55],
    fill: ["#de8a5c", "#d97a50", "#d97a50", "#e0825a", "#e48c5c", "#eaa067", "#edb874"],
  },
};

/** How the night's darkness (0…1) fades each element in or out, and the shade it lays over land, sea and ship. */
export const NIGHT = {
  shade: "#1e1530",
  /** The shade at full darkness: `opacity` overall, fading up the sky from `foot` (y) to `top` (y) down to `topOpacity` of it. */
  veil: { opacity: 0.55, top: 190, foot: 320, topOpacity: 0.4 },
  sunFade: [0, 0.6],
  starFade: [0.45, 0.95],
  lightsFade: [0.35, 0.85],
  /** How far the white clouds fade by deep night, so they don't glare against the dark sky. */
  cloudOpacity: 0.28,
  /** Stars scattered over the sky of every screen shape, in view units. */
  stars: { count: 72, seed: 17, box: { x: -480, y: -220, width: 1360, height: 420 } },
  /** The crescent moon's arc across the night, keyed along the camera in view units. */
  moon: { stops: [5.2, 6.35, 7.5], x: [118, 200, 292], y: [178, 110, 166] },
} as const;

/**
 * Foreground clumps on the near layer, which pans at PARALLAX.fore: [x, mirrored]. Each grows reeds by the pond,
 * grass on land, or rolls as a swell over open sea, by what it passes in front of (see getForegroundKind).
 * None just west of Bloom, where the opening headline sits, and none in front of a chapter's action.
 */
export const FOREGROUND: ReadonlyArray<readonly [number, boolean]> = [
  [-1320, false],
  [-1100, true],
  [-880, false],
  [-640, true],
  [-4, false],
  [394, true],
  [506, false],
  [920, true],
  [1008, false],
  [1396, true],
  [1506, false],
  [1898, true],
  [1996, false],
  [2490, false],
  [2770, true],
  [3060, false],
  [3350, true],
  [3640, false],
  [3920, true],
  [4200, false],
  [4480, true],
  [4916, false],
  [5006, true],
  [5394, false],
  [5506, true],
  [5900, false],
];

export const POP = {
  /** Lifetime of a popped makhana before it is removed from the stage. */
  lifetimeMs: 1400,
  /** Cap on simultaneous pops so frantic tapping never piles up DOM nodes. */
  maxActive: 24,
} as const;

/** Cross-fade of the chapter caption, in seconds. */
export const CAPTION_FADE = 0.4;
