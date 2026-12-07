export const ALL_CATEGORIES = "All";

export const FINDS_CATALOGUE_TEST_IDS = {
  root: "finds-catalogue",
  filter: "finds-catalogue-filter",
  resultCount: "finds-catalogue-result-count",
  list: "finds-catalogue-list",
} as const;

export const FINDS_CATALOGUE_COPY = {
  filterLabel: "Filter finds by category",
  resultCount: (count: number) => `Showing ${count} ${count === 1 ? "find" : "finds"}`,
} as const;
