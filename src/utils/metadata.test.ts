import { describe, expect, it } from "vitest";

import { PAGE_META } from "@/content/pages";

import { buildPageMetadata } from "./metadata";

describe("buildPageMetadata", () => {
  it("builds title, description, canonical and social cards for a page", () => {
    const metadata = buildPageMetadata("finds", "/finds");

    expect(metadata).toEqual({
      title: PAGE_META.finds.title,
      description: PAGE_META.finds.description,
      alternates: { canonical: "/finds" },
      openGraph: { title: "Finds | Bharath Finds", description: PAGE_META.finds.description, url: "/finds" },
      twitter: { title: "Finds | Bharath Finds", description: PAGE_META.finds.description },
    });
  });
});
