export const FIND_CARD_TEST_IDS = {
  root: "find-card",
  enquire: "find-card-enquire",
} as const;

export const FIND_CARD_COPY = {
  enquire: "Enquire about this find",
  tagsLabel: "Available as",
} as const;

/**
 * Rendered photo width per layout: the shell's content width (max 88rem less padding) split into the
 * catalogue's columns, which are 3 from `lg`, 2 from `sm` and 1 below.
 */
export const FIND_CARD_IMAGE_SIZES = "(min-width: 1408px) 413px, (min-width: 1024px) 29vw, (min-width: 640px) 44vw, 90vw";
