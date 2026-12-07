import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createElement } from "react";

import type { Find } from "@/content/finds";
import { FIND_FEATURE_TEST_IDS } from "@/features/finds/FindFeature/constant";

import { FINDS_CATALOGUE_TEST_IDS } from "./constant";
import { FindsCatalogue } from "./FindsCatalogue";

export const findsCataloguePageObjects = {
  // --- setup ---
  renderCatalogue: (finds: readonly Find[]) => render(createElement(FindsCatalogue, { finds })),

  // --- lookups ---
  queryFilters: () => screen.queryAllByTestId(FINDS_CATALOGUE_TEST_IDS.filter),
  getPressedFilterText: () =>
    screen
      .queryAllByTestId(FINDS_CATALOGUE_TEST_IDS.filter)
      .find((filter) => filter.getAttribute("aria-pressed") === "true")?.textContent ?? null,
  getResultCountText: () => screen.getByTestId(FINDS_CATALOGUE_TEST_IDS.resultCount).textContent,
  getFindIds: () => screen.getAllByTestId(FIND_FEATURE_TEST_IDS.root).map((find) => find.id),
  getEnquireLinkHrefs: () =>
    screen.getAllByTestId(FIND_FEATURE_TEST_IDS.enquire).map((link) => link.getAttribute("href")),

  // --- actions ---
  chooseFilter: async (index: number) => {
    await userEvent.click(screen.getAllByTestId(FINDS_CATALOGUE_TEST_IDS.filter)[index]);
  },
};
