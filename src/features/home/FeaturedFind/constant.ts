export const FEATURED_FIND_TEST_IDS = {
  root: "home-featured-find",
  tab: "home-featured-find-tab",
  panel: "home-featured-find-panel",
  caption: "home-featured-find-caption",
} as const;

export const FEATURED_FIND_IDS = {
  formsLabel: "featured-forms-label",
  tab: (index: number) => `featured-form-tab-${index}`,
  panel: "featured-form-panel",
} as const;

export const FEATURED_FIND_FACT_LABELS = {
  region: "Origin",
  season: "Season",
  supply: "Supply",
} as const;
