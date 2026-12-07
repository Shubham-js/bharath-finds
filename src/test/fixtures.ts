import type { StaticImageData } from "next/image";

import type { Find } from "@/content/finds";
import type { CaptionedImage } from "@/types/content";

export function fakeImage(name: string): StaticImageData {
  return { src: `/${name}.webp`, width: 640, height: 800, blurDataURL: "data:image/webp;base64,AA==" };
}

export function fakeCaptionedImages(count: number): CaptionedImage[] {
  return Array.from({ length: count }, (_, index) => ({
    src: fakeImage(`photo-${index + 1}`),
    alt: `Photograph ${index + 1}`,
    caption: `Caption ${index + 1}`,
  }));
}

export function fakeFind(overrides: Partial<Find> = {}): Find {
  return {
    slug: "fox-nuts",
    name: "Fox Nuts",
    localName: "Makhana",
    category: "Fox Nuts",
    region: "Bihar",
    season: "Aug – Oct",
    supply: "Year-round",
    availability: "Harvest Aug to Oct, supplied year-round",
    description: "The seed of the prickly water lily.",
    tags: ["Dried", "Hand-popped"],
    specs: [{ label: "Origin", value: "Bihar, India" }],
    images: fakeCaptionedImages(2),
    ...overrides,
  };
}
