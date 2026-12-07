import { describe, expect, it } from "vitest";

import { lineRevealStyle, revealDelay } from "./style";

describe("style helpers", () => {
  it("sets the reveal delay custom property in ms", () => {
    expect(revealDelay(450)).toEqual({ "--reveal-delay": "450ms" });
  });

  it("sets the line index and delay for masked lines", () => {
    expect(lineRevealStyle(2, 150)).toEqual({ "--line-index": 2, "--reveal-delay": "150ms" });
  });
});
