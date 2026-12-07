import type { Metadata } from "next";

import { PAGE_META } from "@/content/pages";
import { SITE } from "@/content/site";

type PageKey = keyof typeof PAGE_META;

/** Consistent per-route metadata: title (templated by the root layout), description, canonical and social cards. */
export function buildPageMetadata(page: PageKey, path: string): Metadata {
  const { title, description } = PAGE_META[page];
  const fullTitle = `${title} | ${SITE.name}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: fullTitle, description, url: path },
    twitter: { title: fullTitle, description },
  };
}
