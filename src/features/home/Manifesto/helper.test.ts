import { describe, expect, it } from "vitest";

import { getTokenRange, splitIntoWords } from "./helper";

describe("splitIntoWords", () => {
  it("splits on any whitespace and drops empty runs", () => {
    expect(splitIntoWords("  The best  of\nIndia ")).toEqual(["The", "best", "of", "India"]);
  });

  it("returns no words for blank text", () => {
    expect(splitIntoWords("   ")).toEqual([]);
  });
});

describe("getTokenRange", () => {
  it("gives each word an overlapping window that never exceeds 1", () => {
    expect(getTokenRange(0, 10)).toEqual([0, 0.3]);
    expect(getTokenRange(9, 10)).toEqual([0.9, 1]);
  });

  it("falls back to the full range for an empty statement", () => {
    expect(getTokenRange(0, 0)).toEqual([0, 1]);
  });
});
