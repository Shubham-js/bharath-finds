import foxnutGraded from "@/assets/images/foxnut-graded.webp";
import foxnutHandPopped from "@/assets/images/foxnut-handpopped.webp";
import foxnutRaw from "@/assets/images/foxnut-raw.webp";
import foxnutRoasted from "@/assets/images/foxnut-roasted.webp";
import type { CaptionedImage, LabelledValue } from "@/types/content";

export type Find = {
  slug: string;
  name: string;
  /** Local name, shown as a secondary label */
  localName?: string;
  /** Drives the filter chips on /finds */
  category: string;
  region: string;
  /** Short harvest window, e.g. "Aug – Oct" */
  season: string;
  /** Short supply note, e.g. "Year-round" */
  supply: string;
  /** Full availability sentence */
  availability: string;
  description: string;
  tags: readonly string[];
  specs: readonly LabelledValue[];
  images: readonly CaptionedImage[];
};

/** Add a product by adding one object here. Everything else on the site follows. */
export const FINDS: readonly Find[] = [
  {
    slug: "fox-nuts",
    name: "Fox Nuts",
    localName: "Makhana",
    category: "Fox Nuts",
    region: "Bihar",
    season: "Aug – Oct",
    supply: "Year-round",
    availability: "Harvest Aug to Oct, supplied year-round",
    description:
      "The seed of the prickly water lily, gathered from the ponds of Bihar and popped by hand over wood fires. Supplied dried, raw or roasted, graded by size, in bulk or retail packs.",
    tags: ["Dried", "Hand-popped", "Raw or roasted", "Graded by size", "Bulk or retail packs"],
    specs: [
      { label: "Origin", value: "Bihar, India" },
      { label: "Season", value: "Harvested August to October" },
      { label: "Supply", value: "Year-round" },
      { label: "Forms", value: "Dried · Raw · Roasted & flavoured" },
      { label: "Grading", value: "By size — small, medium, large" },
      { label: "Packing", value: "Bulk or retail packs" },
    ],
    images: [
      {
        src: foxnutRaw,
        caption: "Raw & dried",
        alt: "Raw, dried fox nuts in a ceramic bowl with a wooden scoop",
      },
      {
        src: foxnutHandPopped,
        caption: "Hand-popped",
        alt: "A woman hand-popping fox nuts in an iron wok over a wood fire",
      },
      {
        src: foxnutRoasted,
        caption: "Roasted & flavoured",
        alt: "Roasted, spiced fox nuts in a terracotta bowl",
      },
      {
        src: foxnutGraded,
        caption: "Graded by size",
        alt: "Fox nuts sorted into small, medium and large grades",
      },
    ],
  },
];
