import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { createElement, Fragment } from "react";
import { vi } from "vitest";

import { Hero } from "@/features/home/Hero/Hero";

import { STORY_IDS, STORY_TEST_IDS } from "./constant";

/**
 * jsdom has no layout, so the page gives the story a fixed geometry: a viewport this tall,
 * a story section this tall at the top of the page, and the section after it at `afterTop`.
 */
export const STORY_LAYOUT = {
  viewportHeight: 1000,
  sectionHeight: 5000,
  afterTop: 5000,
} as const;

const root = document.documentElement;

const defineValue = (target: object, key: string, value: unknown) => {
  Object.defineProperty(target, key, { configurable: true, value });
};

const toRect = (top: number, height: number) => DOMRect.fromRect({ x: 0, y: top, width: 1440, height });

/** Gives the document a scrollable viewport, which motion's scroll tracking measures. */
const stubViewport = () => {
  defineValue(document, "scrollingElement", root);
  defineValue(root, "clientHeight", STORY_LAYOUT.viewportHeight);
  defineValue(root, "scrollHeight", STORY_LAYOUT.sectionHeight + STORY_LAYOUT.viewportHeight);
  defineValue(root, "scrollTop", 0);
  defineValue(window, "innerHeight", STORY_LAYOUT.viewportHeight);
  defineValue(window, "scrollY", 0);
};

const stubSection = () => {
  const section = screen.getByTestId(STORY_TEST_IDS.root);
  defineValue(section, "clientHeight", STORY_LAYOUT.sectionHeight);
  section.getBoundingClientRect = () => toRect(-window.scrollY, STORY_LAYOUT.sectionHeight);
  const after = document.getElementById(STORY_IDS.after);
  if (after) after.getBoundingClientRect = () => toRect(STORY_LAYOUT.afterTop - window.scrollY, STORY_LAYOUT.viewportHeight);
};

/** Lets motion's frame loop (requestAnimationFrame runs on timers in tests) settle springs and state. */
const settle = async (ms = 1000) => {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(ms);
  });
};

const getStage = () => screen.getByTestId(STORY_TEST_IDS.stage);

const getIntro = () => screen.getByTestId(STORY_TEST_IDS.intro);

export const makhanaStoryPageObjects = {
  // --- setup ---
  /** The home hero as shipped: the story with the brand intro, optionally followed by the skip target. */
  renderStory: async ({ withAfterSection = true }: { withAfterSection?: boolean } = {}) => {
    stubViewport();
    vi.mocked(window.scrollTo).mockClear();
    const view = render(
      createElement(
        Fragment,
        null,
        createElement(Hero),
        withAfterSection ? createElement("div", { id: STORY_IDS.after }) : null,
      ),
    );
    stubSection();
    await settle();
    return view;
  },

  // --- lookups ---
  getRoot: () => screen.getByTestId(STORY_TEST_IDS.root),
  getRootHeight: () => screen.getByTestId(STORY_TEST_IDS.root).style.height,
  getIntroHeading: () => within(getIntro()).getByRole("heading", { level: 1 }),
  getIntroTextMatches: (text: string) => within(getIntro()).queryAllByText(text),
  getIntroLink: (name: string) => within(getIntro()).getByRole("link", { name }),
  getChapterRailNav: (name: string) => screen.getByRole("navigation", { name }),
  getRailItems: () => screen.getAllByTestId(STORY_TEST_IDS.chapterRailItem),
  getCurrentRailIndex: () =>
    screen.getAllByTestId(STORY_TEST_IDS.chapterRailItem).findIndex((item) => item.getAttribute("aria-current") === "step"),
  getCaption: () => screen.getByTestId(STORY_TEST_IDS.caption),
  getCaptionText: () => screen.getByTestId(STORY_TEST_IDS.caption).textContent,
  getStage,
  /** For each cullable group of the illustration, in document order: whether it is out of the render. */
  getCulledFlags: () => screen.getAllByTestId(STORY_TEST_IDS.cull).map((group) => group.hasAttribute("data-culled")),
  getPops: () => screen.queryAllByTestId(STORY_TEST_IDS.pop),
  queryPopCounter: () => screen.queryByTestId(STORY_TEST_IDS.popCounter),
  getPopCounterText: () => screen.getByTestId(STORY_TEST_IDS.popCounter).textContent,
  queryPopCta: () => screen.queryByTestId(STORY_TEST_IDS.popCta),
  getSkipLink: () => screen.getByTestId(STORY_TEST_IDS.skipLink),
  getScrollToCalls: () => vi.mocked(window.scrollTo).mock.calls,

  // --- actions ---
  /** Scrolls the page to `top`, as the browser would, and lets the camera settle. */
  scrollPageTo: async (top: number) => {
    defineValue(root, "scrollTop", top);
    defineValue(window, "scrollY", top);
    fireEvent.scroll(window);
    await settle();
  },
  // Plain clicks: user-event's own pacing waits on timers, which this story's tests run fake.
  clickRailItem: (index: number) => {
    fireEvent.click(screen.getAllByTestId(STORY_TEST_IDS.chapterRailItem)[index]);
  },
  clickSkipLink: () => {
    fireEvent.click(screen.getByTestId(STORY_TEST_IDS.skipLink));
  },
  /** A mouse pops on press. */
  pressStageWithMouse: (times = 1) => {
    for (let tap = 0; tap < times; tap++) fireEvent.pointerDown(getStage(), { pointerType: "mouse" });
  },
  releaseMouseOnStage: () => {
    fireEvent.pointerUp(getStage(), { pointerType: "mouse" });
  },
  /** Touch waits for the lift, since a press may start a scroll. */
  pressStageWithTouch: () => {
    fireEvent.pointerDown(getStage(), { pointerType: "touch" });
  },
  liftTouchFromStage: () => {
    fireEvent.pointerUp(getStage(), { pointerType: "touch" });
  },
  waitFor: settle,
};
