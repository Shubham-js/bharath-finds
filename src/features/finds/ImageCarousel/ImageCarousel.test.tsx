import { describe, expect, it } from "vitest";

import { fakeCaptionedImages } from "@/test/fixtures";

import { getCarouselKeyAction, getScrollOffsetForSlide, getSlideIndexFromScroll } from "./helper";
import { imageCarouselPageObjects as po } from "./ImageCarousel.pageObjects";

const IMAGES = fakeCaptionedImages(4);

describe("ImageCarousel", () => {
  it("renders one labelled slide per photograph and starts on the first", () => {
    po.renderCarousel(IMAGES);

    expect(po.getRegion()).toHaveAttribute("aria-label", "Fox Nuts photographs");
    expect(po.getSlides()).toHaveLength(4);
    expect(po.getSlides()[0]).toHaveAttribute("aria-label", "1 of 4");
    expect(po.getCounterText()).toBe("01 / 04");
    expect(po.getPreviousButton()).toBeDisabled();
  });

  it("moves forward and back with the arrow buttons", async () => {
    po.renderCarousel(IMAGES);
    po.setTrackWidth(400);

    await po.clickNext();
    expect(po.getCounterText()).toBe("02 / 04");
    expect(po.getTrackScrollLeft()).toBe(400);
    expect(po.getCurrentDotIndex()).toBe(1);

    await po.clickPrevious();
    expect(po.getCounterText()).toBe("01 / 04");
  });

  it("jumps straight to a photograph from its dot and stops at the last one", async () => {
    po.renderCarousel(IMAGES);

    await po.clickDot(3);

    expect(po.getCounterText()).toBe("04 / 04");
    expect(po.getNextButton()).toBeDisabled();
  });

  it("responds to the arrow keys on the focused track", async () => {
    po.renderCarousel(IMAGES);

    await po.pressKeyOnTrack("ArrowRight");
    expect(po.getCounterText()).toBe("02 / 04");

    await po.pressKeyOnTrack("ArrowLeft");
    expect(po.getCounterText()).toBe("01 / 04");

    await po.pressKeyOnTrack("Enter");
    expect(po.getCounterText()).toBe("01 / 04");
  });

  it("follows the track when it is swiped", async () => {
    po.renderCarousel(IMAGES);
    po.setTrackWidth(400);

    await po.swipeTo(800);

    expect(po.getCounterText()).toBe("03 / 04");
  });
});

describe("carousel helpers", () => {
  it("derives the slide from the scroll position, clamped and safe before layout", () => {
    expect(getSlideIndexFromScroll(410, 400, 4)).toBe(1);
    expect(getSlideIndexFromScroll(5000, 400, 4)).toBe(3);
    expect(getSlideIndexFromScroll(400, 0, 4)).toBe(0);
  });

  it("computes the scroll offset for a slide", () => {
    expect(getScrollOffsetForSlide(2, 300, 4)).toBe(600);
    expect(getScrollOffsetForSlide(9, 300, 4)).toBe(900);
  });

  it("maps only the horizontal arrow keys", () => {
    expect(getCarouselKeyAction("ArrowLeft")).toBe("previous");
    expect(getCarouselKeyAction("ArrowRight")).toBe("next");
    expect(getCarouselKeyAction("ArrowUp")).toBeNull();
  });
});
