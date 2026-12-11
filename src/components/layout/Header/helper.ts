import { HEADER_SCROLL } from "./constant";

/** `onDark`: light text over maroon. `onLight`: maroon text over beige. */
export type HeaderTone = "onDark" | "onLight";

type ToneInput = {
  isAtTop: boolean;
  isMenuOpen: boolean;
};

/** Every page opens on a light section, so the header is maroon-on-beige except over the open menu. */
export function getHeaderTone({ isMenuOpen }: Pick<ToneInput, "isMenuOpen">): HeaderTone {
  return isMenuOpen ? "onDark" : "onLight";
}

/** The header is see-through at the top of the page and whenever the menu covers the screen. */
export function isHeaderTransparent({ isAtTop, isMenuOpen }: ToneInput): boolean {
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
