import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";

import { HOME_HERO, HOME_STORY } from "@/content/home";

import { CHAPTER_FOCUS, CHAPTER_TRAVEL, POP, STORY_IDS, STORY_SCROLL } from "./constant";
import { buildCameraStops, getChapterScrollTop, getStageView, getStoryHeight } from "./helper";
import { makhanaStoryPageObjects as po, STORY_LAYOUT } from "./MakhanaStory.pageObjects";

const CHAPTERS = HOME_STORY.chapters;
const [FIRST_MILESTONE, SECOND_MILESTONE, FINAL_MILESTONE] = HOME_STORY.popMilestones;

/** The stage is never measured in jsdom (nor does any media query match), so the story frames itself for the fallback screen. */
const STOPS = buildCameraStops(getStageView({ width: 0, height: 0 }, false).introCamera, CHAPTER_FOCUS, STORY_SCROLL, CHAPTER_TRAVEL);
const LAST = CHAPTERS.length - 1;
const SECTION = { top: 0, height: STORY_LAYOUT.sectionHeight };
const chapterTop = (index: number) => getChapterScrollTop(index, STOPS, SECTION, STORY_LAYOUT.viewportHeight);

describe("MakhanaStory", () => {
  // Pop clean-ups and motion's frame loop both run on timers; one clock for the whole file.
  beforeAll(() => {
    vi.useFakeTimers();
  });

  afterAll(() => {
    vi.useRealTimers();
  });

  it("opens on the brand intro: headline, lead and both calls to action", async () => {
    await po.renderStory();

    expect(po.getRoot()).toHaveAttribute("aria-label", HOME_STORY.label);
    expect(po.getIntroHeading()).toHaveTextContent("The world");
    expect(po.getIntroHeading()).toHaveTextContent("finds India.");
    expect(po.getIntroTextMatches(HOME_HERO.lead).length).toBeGreaterThan(0);
    expect(po.getIntroLink(HOME_HERO.primaryCta.label)).toHaveAttribute("href", HOME_HERO.primaryCta.href);
    expect(po.getIntroLink(HOME_HERO.secondaryCta.label)).toHaveAttribute("href", HOME_HERO.secondaryCta.href);
    expect(po.queryPopCounter()).not.toBeInTheDocument();
  });

  it("sizes the pinned section to the story's scroll length", async () => {
    await po.renderStory();

    expect(po.getRootHeight()).toBe(getStoryHeight(STOPS.length));
  });

  it("lists all seven chapters on a labelled rail, the first marked current", async () => {
    await po.renderStory();

    expect(po.getChapterRailNav(HOME_STORY.controlsLabel)).toBeInTheDocument();
    expect(po.getRailItems()).toHaveLength(7);
    expect(CHAPTERS.map((chapter) => chapter.id).slice(-2)).toEqual(["arrive", "receive"]);
    po.getRailItems().forEach((item, index) => {
      expect(item).toHaveAttribute("aria-label", HOME_STORY.railItemLabel(index + 1, CHAPTERS[index].name));
    });
    expect(po.getCurrentRailIndex()).toBe(0);
  });

  it("captions the first chapter", async () => {
    await po.renderStory();

    expect(po.getCaption()).toHaveAttribute("id", STORY_IDS.caption);
    expect(po.getCaptionText()).toContain(`${HOME_STORY.chapterLabel(1, CHAPTERS.length)} · ${CHAPTERS[0].name}`);
    expect(po.getCaptionText()).toContain("Born in the ponds of Bihar");
    expect(po.getCaptionText()).toContain(CHAPTERS[0].body);
  });

  it("scrolls smoothly to where a chapter settles when its rail stop is clicked", async () => {
    await po.renderStory();

    po.clickRailItem(3);

    expect(po.getScrollToCalls()).toEqual([[{ top: chapterTop(3), behavior: "smooth" }]]);
    expect(chapterTop(3)).toBeGreaterThan(chapterTop(2));
  });

  it("moves the caption and rail on as the page scrolls, swapping the scroll cue for the pop counter", async () => {
    await po.renderStory();

    await po.scrollPageTo(chapterTop(1));

    expect(po.getCaptionText()).toContain(`${HOME_STORY.chapterLabel(2, CHAPTERS.length)} · ${CHAPTERS[1].name}`);
    expect(po.getCurrentRailIndex()).toBe(1);
    expect(po.getPopCounterText()).toBe(HOME_STORY.popHint);
  });

  it("follows the voyage on to the destination port and the buyer's door", async () => {
    await po.renderStory();

    await po.scrollPageTo(chapterTop(LAST - 1));
    expect(po.getCaptionText()).toContain(`${HOME_STORY.chapterLabel(LAST, CHAPTERS.length)} · ${CHAPTERS[LAST - 1].name}`);
    expect(po.getCaptionText()).toContain("Arriving at your port");
    expect(po.getCurrentRailIndex()).toBe(LAST - 1);

    await po.scrollPageTo(chapterTop(LAST));
    expect(po.getCaptionText()).toContain(`${HOME_STORY.chapterLabel(CHAPTERS.length, CHAPTERS.length)} · ${CHAPTERS[LAST].name}`);
    expect(po.getCaptionText()).toContain("In your hands, as promised");
    expect(po.getCurrentRailIndex()).toBe(LAST);
  });

  it("gives the voyage to the destination more scroll than a step between neighbouring chapters", () => {
    expect(chapterTop(LAST - 1) - chapterTop(LAST - 2)).toBeGreaterThan(chapterTop(LAST) - chapterTop(LAST - 1));
  });

  it("pops a makhana when a mouse presses the stage, not when it releases", async () => {
    await po.renderStory();
    await po.scrollPageTo(chapterTop(0));

    po.pressStageWithMouse();
    po.releaseMouseOnStage();

    expect(po.getPops()).toHaveLength(1);
    expect(po.getPopCounterText()).toBe(HOME_STORY.popCount(1));
  });

  it("waits for a touch to lift before popping", async () => {
    await po.renderStory();
    await po.scrollPageTo(chapterTop(0));

    po.pressStageWithTouch();
    expect(po.getPops()).toHaveLength(0);

    po.liftTouchFromStage();
    expect(po.getPops()).toHaveLength(1);
    expect(po.getPopCounterText()).toBe(HOME_STORY.popCount(1));
  });

  it("celebrates pop milestones and offers an enquiry at the last one", async () => {
    await po.renderStory();
    await po.scrollPageTo(chapterTop(0));

    po.pressStageWithMouse(FIRST_MILESTONE.at);
    expect(po.getPopCounterText()).toBe(`${HOME_STORY.popCount(FIRST_MILESTONE.at)} · ${FIRST_MILESTONE.message}`);

    po.pressStageWithMouse(SECOND_MILESTONE.at - FIRST_MILESTONE.at);
    expect(po.getPopCounterText()).toBe(`${HOME_STORY.popCount(SECOND_MILESTONE.at)} · ${SECOND_MILESTONE.message}`);
    expect(po.queryPopCta()).not.toBeInTheDocument();

    po.pressStageWithMouse(FINAL_MILESTONE.at - SECOND_MILESTONE.at);
    expect(po.getPopCounterText()).toBe(`${HOME_STORY.popCount(FINAL_MILESTONE.at)} · ${FINAL_MILESTONE.message}`);
    expect(po.queryPopCta()).toHaveAttribute("href", "/enquire");
    expect(po.queryPopCta()).toHaveTextContent(HOME_STORY.popCta.label);
  });

  it("caps the pearls on stage however fast the visitor taps, while still counting every pop", async () => {
    await po.renderStory();
    await po.scrollPageTo(chapterTop(0));

    po.pressStageWithMouse(POP.maxActive + 6);

    expect(po.getPops()).toHaveLength(POP.maxActive);
    expect(po.getPopCounterText()).toBe(`${HOME_STORY.popCount(POP.maxActive + 6)} · ${FINAL_MILESTONE.message}`);
  });

  it("clears each pearl once its lifetime is over, keeping the count", async () => {
    await po.renderStory();
    await po.scrollPageTo(chapterTop(0));

    po.pressStageWithMouse(3);
    await po.waitFor(POP.lifetimeMs - 100);
    expect(po.getPops()).toHaveLength(3);

    await po.waitFor(100);
    expect(po.getPops()).toHaveLength(0);
    expect(po.getPopCounterText()).toBe(HOME_STORY.popCount(3));
  });

  it("draws only the stretch of the world around the camera, and follows it", async () => {
    await po.renderStory();

    const atOpening = po.getCulledFlags();
    expect(atOpening).toContain(true);
    expect(atOpening).toContain(false);

    await po.scrollPageTo(chapterTop(LAST));

    const atEnd = po.getCulledFlags();
    expect(atEnd).toContain(false);
    expect(atEnd).not.toEqual(atOpening);
  });

  it("skips smoothly to the section after the story", async () => {
    await po.renderStory();

    expect(po.getSkipLink()).toHaveAttribute("href", `#${STORY_IDS.after}`);
    // Narrow phones see the short label; everyone hears the full one.
    expect(po.getSkipLink()).toHaveAccessibleName(HOME_STORY.skip);

    po.clickSkipLink();

    expect(po.getScrollToCalls()).toEqual([[{ top: STORY_LAYOUT.afterTop, behavior: "smooth" }]]);
  });

  it("leaves the skip link to the browser when there is no section to skip to", async () => {
    await po.renderStory({ withAfterSection: false });

    po.clickSkipLink();

    expect(po.getScrollToCalls()).toEqual([]);
  });
});
