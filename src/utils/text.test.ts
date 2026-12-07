import { describe, expect, it } from "vitest";

import { escapeHtml, fillTemplate, formatIndex, parseEmphasis, stripEmphasis } from "./text";

describe("parseEmphasis", () => {
  it("returns a single plain segment when there is no emphasis", () => {
    expect(parseEmphasis("The Finds")).toEqual([{ text: "The Finds", emphasis: false }]);
  });

  it("splits plain and emphasised runs in order", () => {
    expect(parseEmphasis("Every find has an *origin.*")).toEqual([
      { text: "Every find has an ", emphasis: false },
      { text: "origin.", emphasis: true },
    ]);
  });

  it("handles emphasis at the start and multiple runs", () => {
    expect(parseEmphasis("*We* find what *matters*, always")).toEqual([
      { text: "We", emphasis: true },
      { text: " find what ", emphasis: false },
      { text: "matters", emphasis: true },
      { text: ", always", emphasis: false },
    ]);
  });

  it("returns no segments for an empty string", () => {
    expect(parseEmphasis("")).toEqual([]);
  });
});

describe("stripEmphasis", () => {
  it("removes emphasis markers but keeps the words", () => {
    expect(stripEmphasis("Registered, licensed, *inspected.*")).toBe(
      "Registered, licensed, inspected.",
    );
  });
});

describe("formatIndex", () => {
  it("zero-pads to two digits by default", () => {
    expect(formatIndex(1)).toBe("01");
    expect(formatIndex(12)).toBe("12");
  });

  it("supports a custom width", () => {
    expect(formatIndex(7, 3)).toBe("007");
  });
});

describe("escapeHtml", () => {
  it("escapes every HTML-significant character", () => {
    expect(escapeHtml(`<a href="x">Tom & Jerry's</a>`)).toBe(
      "&lt;a href=&quot;x&quot;&gt;Tom &amp; Jerry&#39;s&lt;/a&gt;",
    );
  });

  it("leaves safe text untouched", () => {
    expect(escapeHtml("Fox nuts, 20 tonnes")).toBe("Fox nuts, 20 tonnes");
  });
});

describe("fillTemplate", () => {
  it("replaces known placeholders", () => {
    expect(fillTemplate("{name}, from *{region}.*", { name: "Fox nuts", region: "Bihar" })).toBe(
      "Fox nuts, from *Bihar.*",
    );
  });

  it("leaves unknown placeholders intact", () => {
    expect(fillTemplate("Hello {who}", {})).toBe("Hello {who}");
  });
});
