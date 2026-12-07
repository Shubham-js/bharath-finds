import { describe, expect, it } from "vitest";

import { buildWindingPath, getStopPoints } from "./helper";

describe("getStopPoints", () => {
  it("alternates columns and centres each stop in its row", () => {
    expect(getStopPoints(3, 1000, 600)).toEqual([
      { x: 240, y: 100 },
      { x: 760, y: 300 },
      { x: 240, y: 500 },
    ]);
  });

  it("returns no points for an empty journey", () => {
    expect(getStopPoints(0, 1000, 600)).toEqual([]);
  });
});

describe("buildWindingPath", () => {
  it("drops in above the first stop, curves through each and leaves below the last", () => {
    const path = buildWindingPath(
      [
        { x: 240, y: 100 },
        { x: 760, y: 300 },
      ],
      400,
    );

    expect(path).toBe("M240 0 C240 50 240 50 240 100 C240 200 760 200 760 300 C760 350 760 350 760 400");
  });

  it("returns an empty path when there are no points", () => {
    expect(buildWindingPath([], 200)).toBe("");
  });

  it("rounds coordinates to one decimal place", () => {
    expect(buildWindingPath([{ x: 33.333, y: 10.555 }], 21.11)).toBe(
      "M33.3 0 C33.3 5.3 33.3 5.3 33.3 10.6 C33.3 15.8 33.3 15.8 33.3 21.1",
    );
  });
});
