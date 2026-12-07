import { readFileSync } from "node:fs";
import { resolve } from "node:path";

import { describe, expect, it } from "vitest";

import {
  CHAPTER_FOCUS,
  CHAPTER_TRAVEL,
  FOCUS_X,
  FOREGROUND,
  INTRO_EXIT,
  SHORE,
  SKY_TINTS,
  STAGE,
  STAGE_VIEW,
  STORY_SCROLL,
  STORY_SECTION,
  STORY_WIDE_QUERY,
  VOYAGE,
  VOYAGE_NIGHT,
} from "./constant";
import {
  buildCameraStops,
  buildWavePath,
  getActiveChapter,
  getCameraAtProgress,
  getChapterScrollTop,
  getForegroundKind,
  getForegroundSweep,
  getHorizonCss,
  getIntroExit,
  getReachedMilestone,
  getStageView,
  getStoryHeight,
  getSurfaceAt,
  isRangeInView,
  mergeKeyframes,
  pointsOnEllipse,
  scatterPoints,
  toStagePoint,
} from "./helper";

describe("buildWavePath", () => {
  it("alternates crests and troughs across the range", () => {
    expect(buildWavePath({ from: 0, to: 40, y: 10, amplitude: 2, wavelength: 40 })).toBe(
      "M0 10 Q10 8 20 10 Q30 12 40 10",
    );
  });

  it("clips the last segment to the end of the range", () => {
    expect(buildWavePath({ from: 0, to: 30, y: 0, amplitude: 1, wavelength: 40 })).toBe("M0 0 Q10 -1 20 0 Q25 1 30 0");
  });
});

describe("scatterPoints", () => {
  const box = { x: 10, y: 20, width: 100, height: 50 };

  it("is deterministic for a seed and stays inside the box", () => {
    const first = scatterPoints(20, box, 7);
    expect(scatterPoints(20, box, 7)).toEqual(first);
    for (const point of first) {
      expect(point.x).toBeGreaterThanOrEqual(10);
      expect(point.x).toBeLessThanOrEqual(110);
      expect(point.y).toBeGreaterThanOrEqual(20);
      expect(point.y).toBeLessThanOrEqual(70);
    }
  });

  it("differs between seeds", () => {
    expect(scatterPoints(5, box, 1)).not.toEqual(scatterPoints(5, box, 2));
  });
});

describe("pointsOnEllipse", () => {
  it("places points evenly around the ellipse", () => {
    expect(pointsOnEllipse(4, 10, 5)).toEqual([
      { x: 10, y: 0 },
      { x: 0, y: 5 },
      { x: -10, y: 0 },
      { x: 0, y: -5 },
    ]);
  });
});

describe("toStagePoint", () => {
  const viewBox = { x: -100, y: 50, width: 800, height: 500 };

  it("maps a pointer to view-box units when the box matches the view's aspect", () => {
    // 1600×1000 box → 2px per unit; the pointer is 400px right and 200px down from the box corner.
    expect(toStagePoint(450, 300, { left: 50, top: 100, width: 1600, height: 1000 }, viewBox)).toEqual({ x: 100, y: 150 });
  });

  it("accounts for the cover crop when the box is taller than the view", () => {
    // 800×1000 box → scale 2 (to cover the height), so 1600px of view width: 400px cropped each side.
    expect(toStagePoint(400, 500, { left: 0, top: 0, width: 800, height: 1000 }, viewBox)).toEqual({ x: 300, y: 300 });
  });

  it("falls back to the view centre before the stage has been laid out", () => {
    const centre = { x: 300, y: 300 };

    expect(toStagePoint(120, 80, { left: 0, top: 0, width: 0, height: 0 }, viewBox)).toEqual(centre);
    expect(toStagePoint(120, 80, { left: 10, top: 10, width: 0, height: 300 }, viewBox)).not.toEqual(centre);
  });
});

describe("getStageView", () => {
  it("fills a wide screen at the base height, focused right of centre on the first chapter", () => {
    const { viewBox, introCamera } = getStageView({ width: 1600, height: 1000 }, true);

    expect(viewBox).toEqual({ x: expect.closeTo(FOCUS_X - 800 * STAGE_VIEW.focusShare.wide, 1), y: STAGE_VIEW.bottom - 500, width: 800, height: 500 });
    // The Bloom stage's left edge lands at the wide-screen anchor.
    expect((-viewBox.x - introCamera * STAGE.width) / viewBox.width).toBeCloseTo(STAGE_VIEW.introAnchor.wide, 2);
  });

  it("keeps a minimum width on tall screens and shows more sky instead", () => {
    const { viewBox, introCamera } = getStageView({ width: 390, height: 844 }, false);

    expect(viewBox.width).toBe(STAGE_VIEW.minWidth);
    expect(viewBox.width / viewBox.height).toBeCloseTo(390 / 844, 2);
    expect(viewBox.y + viewBox.height).toBeCloseTo(STAGE_VIEW.bottom, 0);
    expect(viewBox.y).toBeLessThan(0);
    expect(viewBox.x).toBeCloseTo(FOCUS_X - viewBox.width / 2, 0);
    expect((-viewBox.x - introCamera * STAGE.width) / viewBox.width).toBeCloseTo(STAGE_VIEW.introAnchor.stacked, 2);
  });

  it("frames for the layout the copy is in, whatever the screen's shape", () => {
    const anchorOf = ({ viewBox, introCamera }: ReturnType<typeof getStageView>) =>
      (-viewBox.x - introCamera * STAGE.width) / viewBox.width;

    // A narrow landscape window keeps the stacked copy; a landscape phone gets the side-by-side one.
    expect(anchorOf(getStageView({ width: 900, height: 600 }, false))).toBeCloseTo(STAGE_VIEW.introAnchor.stacked, 2);
    expect(anchorOf(getStageView({ width: 844, height: 390 }, true))).toBeCloseTo(STAGE_VIEW.introAnchor.wide, 2);
  });

  it("assumes a desktop screen before the stage is measured", () => {
    expect(getStageView({ width: 0, height: 0 }, true)).toEqual(getStageView(STAGE_VIEW.fallback, true));
  });
});

describe("isRangeInView", () => {
  const view = { x: 0, width: 400 };

  it("sees a stretch of the world layer that overlaps the view, or lies within the margin of it", () => {
    expect(isRangeInView({ from: 100, to: 200, parallax: 1 }, 0, view, 0)).toBe(true);
    expect(isRangeInView({ from: -100, to: 10, parallax: 1 }, 0, view, 0)).toBe(true);
    expect(isRangeInView({ from: 450, to: 500, parallax: 1 }, 0, view, 0)).toBe(false);
    expect(isRangeInView({ from: 450, to: 500, parallax: 1 }, 0, view, 60)).toBe(true);
  });

  it("follows the camera across the world, a layer moving at its own speed", () => {
    const bloom = { from: 0, to: STAGE.width, parallax: 1 };
    // Just past the next chapter, the camera has panned Bloom out of view and Gather into it.
    expect(isRangeInView(bloom, 1.1, view, 0)).toBe(false);
    expect(isRangeInView({ ...bloom, from: STAGE.width, to: 2 * STAGE.width }, 1.1, view, 0)).toBe(true);
    // The far layer pans at a third of the speed, so its first stretch is still in view.
    expect(isRangeInView({ ...bloom, parallax: 1 / 3 }, 1.1, view, 0)).toBe(true);
  });

  it("keeps half a chapter of margin by default, so nothing drawn past its stretch pops in", () => {
    expect(isRangeInView({ from: 590, to: 600, parallax: 1 }, 0, view)).toBe(true);
    expect(isRangeInView({ from: 610, to: 700, parallax: 1 }, 0, view)).toBe(false);
  });
});

describe("STORY_WIDE_QUERY", () => {
  it("is the same query as the story-wide variant that lays out the copy", () => {
    const css = readFileSync(resolve(__dirname, "../../../app/globals.css"), "utf8");
    const variant = /@custom-variant story-wide \{([\s\S]*?)\n\}/.exec(css)?.[1] ?? "";
    const queries = [...variant.matchAll(/@media (.+?) \{/g)].map(([, query]) => query);

    expect(queries.join(", ")).toBe(STORY_WIDE_QUERY);
  });
});

describe("getHorizonCss", () => {
  it("places the waterline where getStageView puts it, on wide and tall screens", () => {
    const framing = { bottom: 550, baseHeight: 500, minWidth: 420 };

    // Wide: (340 − 50) / 500 of the height. Tall: height − (550 − 340) / 420 of the width.
    expect(getHorizonCss(framing)).toBe("max(58%, 100% - 50vw)");
    expect(getHorizonCss()).toMatch(/^max\([\d.]+%, 100% - [\d.]+vw\)$/);
  });
});

describe("buildCameraStops", () => {
  const stops = buildCameraStops(-0.5, [0, 1, 2.2]);

  it("holds on the intro, then pans to and holds on each chapter's focus", () => {
    expect(stops.camera).toEqual([-0.5, -0.5, 0, 0, 1, 1, 2.2, 2.2]);
    expect(stops.progress[0]).toBe(0);
    expect(stops.progress[stops.progress.length - 1]).toBe(1);
    for (let index = 1; index < stops.progress.length; index++) {
      expect(stops.progress[index]).toBeGreaterThan(stops.progress[index - 1]);
    }
  });

  it("anchors each chapter inside its hold", () => {
    stops.anchors.forEach((anchor, index) => {
      expect(anchor).toBeGreaterThan(stops.progress[2 + index * 2]);
      expect(anchor).toBeLessThan(stops.progress[3 + index * 2]);
    });
  });

  it("paces the scroll from the given lengths", () => {
    const even = buildCameraStops(-1, [0, 1], { introHold: 1, travel: 1, hold: 1, outro: 0, anchor: 0.5 });

    expect(even.progress).toEqual([0, 0.2, 0.4, 0.6, 0.8, 1]);
    expect(even.anchors).toEqual([0.5, 0.9]);
    expect(even.length).toBe(5);
    expect(buildCameraStops(-1, CHAPTER_FOCUS, STORY_SCROLL, CHAPTER_TRAVEL).anchors).toHaveLength(CHAPTER_FOCUS.length);
    expect(STORY_SCROLL.anchor).toBeLessThan(1);
  });

  it("stretches a chapter's pan by its travel scale, leaving the others as they were", () => {
    const pacing = { introHold: 1, travel: 1, hold: 1, outro: 0, anchor: 0.5 };
    const long = buildCameraStops(-1, [0, 1], pacing, [1, 3]);

    expect(long.length).toBe(7);
    expect(long.progress.map((at) => at * long.length)).toEqual([0, 1, 2, 3, 6, 7]);
    expect(buildCameraStops(-1, [0, 1], pacing, [1]).length).toBe(5);
  });
});

describe("getStoryHeight", () => {
  it("pins for one screen and adds a fixed stretch of scroll per unit", () => {
    expect(getStoryHeight(10, 46)).toBe("560svh");
    expect(getStoryHeight(2.5)).toBe(`${100 + 2.5 * STORY_SECTION.svhPerUnit}svh`);
  });

  it("keeps the scroll per chapter of the five-chapter story as chapters are added", () => {
    const stops = buildCameraStops(-1, CHAPTER_FOCUS, STORY_SCROLL, CHAPTER_TRAVEL);
    const perChapter = (STORY_SCROLL.travel + STORY_SCROLL.hold) * STORY_SECTION.svhPerUnit;

    expect(parseFloat(getStoryHeight(stops.length))).toBeGreaterThanOrEqual(100 + CHAPTER_FOCUS.length * perChapter);
  });
});

describe("getCameraAtProgress", () => {
  const stops = buildCameraStops(-1, [0, 1], { introHold: 1, travel: 1, hold: 1, outro: 0, anchor: 0.5 });

  it("rests on holds and eases symmetrically through pans", () => {
    expect(getCameraAtProgress(0.1, stops)).toBe(-1);
    expect(getCameraAtProgress(0.3, stops)).toBeCloseTo(-0.5);
    expect(getCameraAtProgress(0.25, stops)).toBeLessThan(-0.75);
    expect(getCameraAtProgress(0.5, stops)).toBe(0);
    expect(getCameraAtProgress(0.7, stops)).toBeCloseTo(0.5);
    expect(getCameraAtProgress(0.9, stops)).toBe(1);
  });

  it("clamps progress outside 0…1", () => {
    expect(getCameraAtProgress(-2, stops)).toBe(-1);
    expect(getCameraAtProgress(3, stops)).toBe(1);
  });
});

describe("getActiveChapter", () => {
  const focus = [0, 1, 2, 6, 7];

  it("picks the chapter whose focus is nearest, clamping beyond either end", () => {
    expect(getActiveChapter(-0.8, focus)).toBe(0);
    expect(getActiveChapter(1.49, focus)).toBe(1);
    expect(getActiveChapter(1.51, focus)).toBe(2);
    expect(getActiveChapter(9, focus)).toBe(4);
  });

  it("hands over halfway across a long gap, keeping the earlier chapter on a tie", () => {
    expect(getActiveChapter(3.9, focus)).toBe(2);
    expect(getActiveChapter(4, focus)).toBe(2);
    expect(getActiveChapter(4.1, focus)).toBe(3);
  });
});

describe("getIntroExit", () => {
  it("is 0 on the opening frame and 1 once the configured share of the first pan is done", () => {
    expect(getIntroExit(-0.8, -0.8)).toBe(0);
    expect(getIntroExit(-0.8 + 0.8 * INTRO_EXIT.end * 0.5, -0.8)).toBeCloseTo(0.5, 2);
    expect(getIntroExit(-0.8 + 0.8 * INTRO_EXIT.end, -0.8)).toBe(1);
    expect(getIntroExit(3, -0.8)).toBe(1);
  });

  it("switches straight over when there is no intro pan", () => {
    expect(getIntroExit(0, 0)).toBe(0);
    expect(getIntroExit(0.1, 0)).toBe(1);
  });
});

describe("getChapterScrollTop", () => {
  const stops = buildCameraStops(-1, [0, 1], { introHold: 1, travel: 1, hold: 1, outro: 0, anchor: 0.5 });
  const section = { top: 100, height: 5000 };

  it("maps a chapter's anchor onto the section's scroll range", () => {
    // Scroll range is 5000 − 1000 = 4000px; the anchors are at 0.5 and 0.9.
    expect(getChapterScrollTop(0, stops, section, 1000)).toBe(2100);
    expect(getChapterScrollTop(1, stops, section, 1000)).toBe(3700);
  });

  it("clamps the chapter index", () => {
    expect(getChapterScrollTop(9, stops, section, 1000)).toBe(3700);
    expect(getChapterScrollTop(-1, stops, section, 1000)).toBe(2100);
  });
});

describe("getReachedMilestone", () => {
  const milestones = [
    { at: 5, message: "five" },
    { at: 12, message: "twelve" },
  ];

  it("returns null before the first milestone", () => {
    expect(getReachedMilestone(4, milestones)).toBeNull();
  });

  it("returns the highest milestone reached", () => {
    expect(getReachedMilestone(5, milestones)?.message).toBe("five");
    expect(getReachedMilestone(30, milestones)?.message).toBe("twelve");
  });
});

describe("mergeKeyframes", () => {
  it("slots extra keyframes between the base ones in camera order", () => {
    expect(mergeKeyframes({ stops: [0, 4, 9], values: ["a", "b", "c"] }, { stops: [5, 7], values: ["x", "y"] })).toEqual({
      stops: [0, 4, 5, 7, 9],
      values: ["a", "b", "x", "y", "c"],
    });
  });

  it("drops stops or values left without a partner", () => {
    expect(mergeKeyframes({ stops: [0, 1, 2], values: [10, 11] }, { stops: [3], values: [13, 14] })).toEqual({
      stops: [0, 1, 3],
      values: [10, 11, 13],
    });
  });
});

describe("the voyage's night", () => {
  const depart = CHAPTER_FOCUS[VOYAGE.from];
  const arrive = CHAPTER_FOCUS[VOYAGE.to];

  it("falls strictly between the two ports' chapters, in camera order", () => {
    VOYAGE_NIGHT.stops.forEach((stop, index) => {
      expect(stop).toBeGreaterThan(index === 0 ? depart : VOYAGE_NIGHT.stops[index - 1]);
      expect(stop).toBeLessThan(arrive);
    });
  });

  it("gives every track a value at each of its stops, and breaks into full day before the destination", () => {
    [VOYAGE_NIGHT.darkness, VOYAGE_NIGHT.skyTint, ...Object.values(VOYAGE_NIGHT.sun)].forEach((track) => {
      expect(track).toHaveLength(VOYAGE_NIGHT.stops.length);
    });
    expect(VOYAGE_NIGHT.darkness.at(-1)).toBe(0);
  });

  it("leaves every chapter's own sky as it was", () => {
    const tint = mergeKeyframes({ stops: CHAPTER_FOCUS, values: SKY_TINTS }, { stops: VOYAGE_NIGHT.stops, values: VOYAGE_NIGHT.skyTint });
    CHAPTER_FOCUS.forEach((stop, index) => {
      expect(tint.values[tint.stops.indexOf(stop)]).toBe(SKY_TINTS[index]);
    });
  });
});

describe("getSurfaceAt", () => {
  it("finds the pond, the land and the open sea between the ports", () => {
    expect(getSurfaceAt(SHORE.pond - 1)).toBe("pond");
    expect(getSurfaceAt(SHORE.pond)).toBe("land");
    expect(getSurfaceAt(SHORE.harbour)).toBe("sea");
    expect(getSurfaceAt(SHORE.quay - 1)).toBe("sea");
    expect(getSurfaceAt(SHORE.quay)).toBe("land");
  });

  it("follows the shores it is given", () => {
    expect(getSurfaceAt(50, { pond: 0, harbour: 40, quay: 60 })).toBe("sea");
  });
});

describe("getForegroundSweep", () => {
  it("spans the world behind a near-layer point from the view's left edge to its right", () => {
    expect(getForegroundSweep(1000, { x: 0, width: 400 }, 1.25)).toEqual([800, 880]);
  });
});

describe("getForegroundKind", () => {
  it("grows reeds by the pond, grass on land and swells at sea", () => {
    expect(getForegroundKind(0)).toBe("reed");
    expect(getForegroundKind(1400)).toBe("grass");
    expect(getForegroundKind(3000)).toBe("swell");
    expect(getForegroundKind(5000)).toBe("grass");
  });

  it("keeps reeds and grass off the open sea, and swells off land, on every common screen", () => {
    /** Half-widths of each clump, swaying or heaving included. */
    const reach = { reed: 30, grass: 24, swell: 80 };
    const screens = [
      { width: 390, height: 844, isWide: false },
      { width: 844, height: 390, isWide: true },
      { width: 1440, height: 900, isWide: true },
      { width: 1920, height: 1080, isWide: true },
      { width: 2560, height: 1080, isWide: true },
    ];
    FOREGROUND.forEach(([x]) => {
      const kind = getForegroundKind(x);
      screens.forEach((screen) => {
        const [from, to] = getForegroundSweep(x, getStageView(screen, screen.isWide).viewBox);
        const left = from - reach[kind];
        const right = to + reach[kind];
        if (kind === "swell") {
          expect(left).toBeGreaterThanOrEqual(SHORE.harbour);
          expect(right).toBeLessThanOrEqual(SHORE.quay);
        } else {
          expect(right <= SHORE.harbour || left >= SHORE.quay).toBe(true);
        }
      });
    });
  });
});
