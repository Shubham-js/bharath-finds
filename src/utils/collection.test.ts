import { describe, expect, it } from "vitest";

import { clampIndex, getRovingIndex, groupBy, wrapIndex } from "./collection";

describe("wrapIndex", () => {
  it("wraps forwards and backwards", () => {
    expect(wrapIndex(3, 3)).toBe(0);
    expect(wrapIndex(-1, 3)).toBe(2);
    expect(wrapIndex(7, 3)).toBe(1);
  });

  it("returns 0 for an empty collection", () => {
    expect(wrapIndex(4, 0)).toBe(0);
  });
});

describe("clampIndex", () => {
  it("keeps the index within bounds", () => {
    expect(clampIndex(-2, 4)).toBe(0);
    expect(clampIndex(9, 4)).toBe(3);
    expect(clampIndex(2, 4)).toBe(2);
  });

  it("returns 0 for an empty collection", () => {
    expect(clampIndex(1, 0)).toBe(0);
  });
});

describe("getRovingIndex", () => {
  it("moves to the next item and wraps at the end", () => {
    expect(getRovingIndex("ArrowDown", 0, 4)).toBe(1);
    expect(getRovingIndex("ArrowRight", 3, 4)).toBe(0);
  });

  it("moves to the previous item and wraps at the start", () => {
    expect(getRovingIndex("ArrowUp", 2, 4)).toBe(1);
    expect(getRovingIndex("ArrowLeft", 0, 4)).toBe(3);
  });

  it("jumps to the first and last items", () => {
    expect(getRovingIndex("Home", 2, 4)).toBe(0);
    expect(getRovingIndex("End", 0, 4)).toBe(3);
    expect(getRovingIndex("End", 0, 0)).toBe(0);
  });

  it("ignores other keys", () => {
    expect(getRovingIndex("Enter", 1, 4)).toBeNull();
  });
});

describe("groupBy", () => {
  it("groups items by key, keys in first-seen order and items in their original order", () => {
    expect(groupBy([5, 12, 7, 18, 1], (n) => (n >= 10 ? "tens" : "units"))).toEqual([
      ["units", [5, 7, 1]],
      ["tens", [12, 18]],
    ]);
  });

  it("returns no groups for no items", () => {
    expect(groupBy([], (n: number) => n)).toEqual([]);
  });
});
