import type { MetadataRoute } from "next";

import { ROUTES } from "@/constants/routes";
import { SITE } from "@/content/site";

const PRIORITY: Record<string, number> = {
  [ROUTES.home]: 1,
  [ROUTES.finds]: 0.9,
  [ROUTES.enquire]: 0.8,
};

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(ROUTES).map((path) => ({
    url: new URL(path, SITE.url).toString(),
    changeFrequency: "monthly",
    priority: PRIORITY[path] ?? 0.7,
  }));
}
