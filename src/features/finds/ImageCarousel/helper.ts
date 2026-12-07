import { clampIndex } from "@/utils/collection";

/** Which slide is in view for a scroll-snapped track. Guards against an unmeasured (0px) track. */
export function getSlideIndexFromScroll(scrollLeft: number, slideWidth: number, count: number): number {
  if (slideWidth <= 0) return 0;
  return clampIndex(Math.round(scrollLeft / slideWidth), count);
}

/** Horizontal offset that brings `index` into view, clamped to the available slides. */
export function getScrollOffsetForSlide(index: number, slideWidth: number, count: number): number {
  return clampIndex(index, count) * slideWidth;
}

export type CarouselKeyAction = "previous" | "next" | null;

export function getCarouselKeyAction(key: string): CarouselKeyAction {
  if (key === "ArrowLeft") return "previous";
  if (key === "ArrowRight") return "next";
  return null;
}
