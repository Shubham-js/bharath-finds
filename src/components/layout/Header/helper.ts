import { DARK_HERO_ROUTES } from "@/content/site";

import { HEADER_SCROLL } from "./constant";

/** `onDark`: light text over maroon. `onLight`: maroon text over beige. */
export type HeaderTone = "onDark" | "onLight";

type ToneInput = {
  pathname: string;
  isAtTop: boolean;
  isMenuOpen: boolean;
};

export function getHeaderTone({ pathname, isAtTop, isMenuOpen }: ToneInput): HeaderTone {
  if (isMenuOpen) return "onDark";
  return isAtTop && DARK_HERO_ROUTES.includes(pathname) ? "onDark" : "onLight";
}

/** The header is see-through at the top of the page and whenever the menu covers the screen. */
export function isHeaderTransparent({ isAtTop, isMenuOpen }: Omit<ToneInput, "pathname">): boolean {
  return isAtTop || isMenuOpen;
}

type HiddenInput = {
  currentY: number;
  previousY: number;
  wasHidden: boolean;
  isLocked: boolean;
};

/** Hide on a deliberate scroll down past the fold; reveal on any deliberate scroll up. */
export function getNextHiddenState({ currentY, previousY, wasHidden, isLocked }: HiddenInput): boolean {
  if (isLocked || currentY <= HEADER_SCROLL.hideAfter) return false;

  const delta = currentY - previousY;
  if (Math.abs(delta) < HEADER_SCROLL.minDelta) return wasHidden;
  return delta > 0;
}
