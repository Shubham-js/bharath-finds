import aboutPacked from "@/assets/images/about-packed.webp";
import aboutQuality from "@/assets/images/about-quality.webp";
import aboutSource from "@/assets/images/about-source.webp";
import sourceField from "@/assets/images/source-field.webp";
import sourceSorting from "@/assets/images/source-sorting.webp";
import { ROUTES } from "@/constants/routes";
import type { CallToAction, CaptionedImage } from "@/types/content";

export type Principle = {
  title: string;
  body: string;
};

export type GapSide = {
  label: string;
  qualities: readonly string[];
};

export const ABOUT_HERO = {
  eyebrow: "About us",
  titleLines: ["A bridge between", "India’s producers", "and *the world.*"],
  lead: "Bharath Finds is a new-generation Indian export house. We exist because the best of India rarely reaches global buyers in a form they can trust.",
} as const;

export const ABOUT_DIPTYCH: readonly CaptionedImage[] = [
  {
    src: sourceField,
    alt: "A grower holding freshly harvested fox nuts beside a wetland pond",
    caption: "Where it begins",
  },
  {
    src: sourceSorting,
    alt: "A team hand-sorting fox nuts at long wooden tables",
    caption: "Where it is chosen",
  },
];

export const ABOUT_WHY = {
  eyebrow: "Why we exist",
  title: "Between the two sits a *gap.*",
  intro:
    "India’s producers are many, skilled and widely spread. Buyers overseas want quality, consistency and a story they can stand behind. Between the two sits a gap of distance, paperwork and trust.",
  resolution:
    "We close that gap. We travel to the source, choose carefully, verify what we find, and handle the journey to your market.",
  producers: {
    label: "India’s producers",
    qualities: ["Many", "Skilled", "Widely spread"],
  } satisfies GapSide,
  buyers: {
    label: "Buyers overseas",
    qualities: ["Quality", "Consistency", "A story to stand behind"],
  } satisfies GapSide,
  gap: ["Distance", "Paperwork", "Trust"],
  bridgeLabel: "Bharath Finds",
} as const;

export const ABOUT_PRINCIPLES = {
  eyebrow: "What we stand for",
  title: "Five principles, *kept.*",
  items: [
    {
      title: "Our philosophy",
      body: "Discovery over volume. We would rather know ten products deeply than list a hundred we have never visited.",
    },
    {
      title: "How we source",
      body: "On site, in person, season by season. We work directly with producers and cooperatives and pay for quality that lasts.",
    },
    {
      title: "Long-term relationships",
      body: "We build repeat partnerships on both sides: producers who know their volumes will be bought, and buyers who know what they will receive.",
    },
    {
      title: "Our commitment to quality",
      body: "Nothing ships until it meets the specification agreed with the buyer.",
    },
    {
      title: "Our vision",
      body: "To make “from India” a mark of discovery and trust in markets across the world.",
    },
  ] satisfies readonly Principle[],
} as const;

export const ABOUT_GALLERY = {
  eyebrow: "In practice",
  title: "From the field to the *crate.*",
  images: [
    { src: aboutSource, alt: "Our team with a grower, inspecting young plants in the field", caption: "At the source" },
    { src: aboutQuality, alt: "Technicians running quality checks in a clean sorting facility", caption: "Sorting and quality checks" },
    { src: aboutPacked, alt: "A packed export crate on a pallet in the warehouse, ready to ship", caption: "Packed and ready to ship" },
  ] satisfies readonly CaptionedImage[],
  cta: { href: ROUTES.finds, label: "Explore our finds" } satisfies CallToAction,
} as const;
