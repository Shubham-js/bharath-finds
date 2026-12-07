import { describe, expect, it } from "vitest";

import { fakeFind } from "@/test/fixtures";

import { findsCataloguePageObjects as po } from "./FindsCatalogue.pageObjects";
import { buildCategoryOptions, filterFindsByCategory, shouldShowFilters } from "./helper";

const FOX_NUTS = fakeFind();
const TURMERIC = fakeFind({ slug: "turmeric", name: "Turmeric", category: "Spices" });
const PEPPER = fakeFind({ slug: "pepper", name: "Black Pepper", category: "Spices" });

describe("FindsCatalogue", () => {
  it("hides the filters while there is only one category", () => {
    po.renderCatalogue([FOX_NUTS]);

    expect(po.queryFilters()).toHaveLength(0);
    expect(po.getResultCountText()).toBe("Showing 1 find");
    expect(po.getFindIds()).toEqual(["fox-nuts"]);
  });

  it("links each find to a prefilled enquiry", () => {
    po.renderCatalogue([FOX_NUTS]);

    expect(po.getEnquireLinkHrefs()).toEqual(["/enquire?product=Fox+Nuts"]);
  });

  it("filters by category and keeps the count in step", async () => {
    po.renderCatalogue([FOX_NUTS, TURMERIC, PEPPER]);

    expect(po.queryFilters()).toHaveLength(3);
    expect(po.getPressedFilterText()).toBe("All3");
    expect(po.getResultCountText()).toBe("Showing 3 finds");

    await po.chooseFilter(2);

    expect(po.getPressedFilterText()).toBe("Spices2");
    expect(po.getFindIds()).toEqual(["turmeric", "pepper"]);
    expect(po.getResultCountText()).toBe("Showing 2 finds");

    await po.chooseFilter(0);
    expect(po.getFindIds()).toHaveLength(3);
  });
});

describe("catalogue helpers", () => {
  it("builds 'All' plus each category with counts, in first-seen order", () => {
    expect(buildCategoryOptions([TURMERIC, FOX_NUTS, PEPPER])).toEqual([
      { value: "All", count: 3 },
      { value: "Spices", count: 2 },
      { value: "Fox Nuts", count: 1 },
    ]);
  });

  it("filters by category and returns everything for 'All'", () => {
    const finds = [FOX_NUTS, TURMERIC];
    expect(filterFindsByCategory(finds, "All")).toBe(finds);
    expect(filterFindsByCategory(finds, "Spices")).toEqual([TURMERIC]);
  });

  it("only shows filters when there is a real choice", () => {
    expect(shouldShowFilters(buildCategoryOptions([FOX_NUTS]))).toBe(false);
    expect(shouldShowFilters(buildCategoryOptions([FOX_NUTS, TURMERIC]))).toBe(true);
  });
});
