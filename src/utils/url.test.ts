import { describe, expect, it } from "vitest";

import {
  enquireAboutProduct,
  enquireAboutTopic,
  isActivePath,
  isKnownTopic,
  mailtoHref,
} from "./url";

describe("enquire links", () => {
  it("encodes the product name as a query parameter", () => {
    expect(enquireAboutProduct("Fox Nuts")).toBe("/enquire?product=Fox+Nuts");
  });

  it("builds a topic link", () => {
    expect(enquireAboutTopic("documents")).toBe("/enquire?topic=documents");
  });
});

describe("mailtoHref", () => {
  it("returns a bare mailto without a subject", () => {
    expect(mailtoHref("a@b.com")).toBe("mailto:a@b.com");
  });

  it("encodes the subject", () => {
    expect(mailtoHref("a@b.com", "Hello & welcome")).toBe(
      "mailto:a@b.com?subject=Hello%20%26%20welcome",
    );
  });
});

describe("isActivePath", () => {
  it("matches home only on the exact root", () => {
    expect(isActivePath("/", "/")).toBe(true);
    expect(isActivePath("/finds", "/")).toBe(false);
  });

  it("matches a section and its nested pages", () => {
    expect(isActivePath("/finds", "/finds")).toBe(true);
    expect(isActivePath("/finds/fox-nuts", "/finds")).toBe(true);
  });

  it("does not match a sibling route that shares a prefix", () => {
    expect(isActivePath("/findsmore", "/finds")).toBe(false);
  });
});

describe("isKnownTopic", () => {
  it("accepts known topics only", () => {
    expect(isKnownTopic("documents")).toBe(true);
    expect(isKnownTopic("pricing")).toBe(false);
    expect(isKnownTopic(null)).toBe(false);
  });
});
