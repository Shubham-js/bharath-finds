import { act, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createElement } from "react";

import type { CaptionedImage } from "@/types/content";

import { CAROUSEL_TEST_IDS } from "./constant";
import { ImageCarousel } from "./ImageCarousel";

export const imageCarouselPageObjects = {
  // --- setup ---
  renderCarousel: (images: readonly CaptionedImage[]) =>
    render(createElement(ImageCarousel, { name: "Fox Nuts", images, sizes: "100vw" })),

  // --- lookups ---
  getRegion: () => screen.getByTestId(CAROUSEL_TEST_IDS.root),
  getSlides: () => screen.getAllByTestId(CAROUSEL_TEST_IDS.slide),
  getCounterText: () => screen.getByTestId(CAROUSEL_TEST_IDS.counter).textContent,
  getPreviousButton: () => screen.getByTestId(CAROUSEL_TEST_IDS.previous),
  getNextButton: () => screen.getByTestId(CAROUSEL_TEST_IDS.next),
  getCurrentDotIndex: () =>
    screen.getAllByTestId(CAROUSEL_TEST_IDS.dot).findIndex((dot) => dot.getAttribute("aria-current") === "true"),
  getTrackScrollLeft: () => screen.getByTestId(CAROUSEL_TEST_IDS.track).scrollLeft,

  // --- actions ---
  setTrackWidth: (width: number) => {
    Object.defineProperty(screen.getByTestId(CAROUSEL_TEST_IDS.track), "clientWidth", { configurable: true, value: width });
  },
  clickNext: async () => {
    await userEvent.click(screen.getByTestId(CAROUSEL_TEST_IDS.next));
  },
  clickPrevious: async () => {
    await userEvent.click(screen.getByTestId(CAROUSEL_TEST_IDS.previous));
  },
  clickDot: async (index: number) => {
    await userEvent.click(screen.getAllByTestId(CAROUSEL_TEST_IDS.dot)[index]);
  },
  pressKeyOnTrack: async (key: string) => {
    screen.getByTestId(CAROUSEL_TEST_IDS.track).focus();
    await userEvent.keyboard(`{${key}}`);
  },
  swipeTo: async (scrollLeft: number) => {
    await act(async () => {
      const track = screen.getByTestId(CAROUSEL_TEST_IDS.track);
      track.scrollLeft = scrollLeft;
      fireEvent.scroll(track);
      await new Promise((resolve) => setTimeout(resolve, 0));
    });
  },
};
