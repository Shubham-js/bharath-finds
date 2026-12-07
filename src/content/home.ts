import aboutPacked from "@/assets/images/about-packed.webp";
import aboutQuality from "@/assets/images/about-quality.webp";
import aboutSource from "@/assets/images/about-source.webp";
import { ROUTES } from "@/constants/routes";
import type { CallToAction, ImageAsset } from "@/types/content";

export type Pillar = {
  verb: string;
  body: string;
  points: readonly string[];
  image: ImageAsset;
  tone: "sand" | "maroon" | "stone";
};

export type StoryChapter = {
  id: string;
  name: string;
  title: string;
  body: string;
};

export const HOME_HERO = {
  eyebrow: "Indian export house",
  titleLines: ["The world", "finds *India.*"],
  subtitle: "We find what *matters.*",
  lead: "We find the best of what India grows, verify it, and deliver it to your market.",
  primaryCta: { href: ROUTES.finds, label: "Explore our finds" } satisfies CallToAction,
  secondaryCta: { href: ROUTES.enquire, label: "Start a conversation" } satisfies CallToAction,
} as const;

/** The scroll-driven illustrated story that opens the home page: one makhana, from the pond to your market. */
export const HOME_STORY = {
  label: "The story of a makhana",
  scrollCue: "Scroll to follow a makhana",
  skip: "Skip the story",
  /** Shown in place of `skip` on narrow phones, where the full label pushes the scroll cue onto two lines. */
  skipShort: "Skip",
  chapters: [
    {
      id: "bloom",
      name: "Bloom",
      title: "Born in the ponds of *Bihar*",
      body: "The prickly water lily spreads its giant leaves across still, shallow ponds.",
    },
    {
      id: "gather",
      name: "Gather",
      title: "Gathered from the *pond floor*",
      body: "From August to October, harvesters dive for the seeds that settle in the mud below.",
    },
    {
      id: "dry",
      name: "Sun-dry",
      title: "Cleaned and dried in the *sun*",
      body: "Washed, winnowed and spread out to dry before the seeds are graded by size.",
    },
    {
      id: "pop",
      name: "Roast & pop",
      title: "Roasted, then popped *by hand*",
      body: "Heated in iron pans and struck with a mallet, each seed bursts into a white pearl.",
    },
    {
      id: "ship",
      name: "Ship",
      title: "Packed and sent to *your market*",
      body: "Graded, packed and shipped with the papers your market asks for.",
    },
    {
      id: "arrive",
      name: "Arrive",
      title: "Arriving at *your port*",
      body: "Unloaded and cleared at the destination port, with every document in order.",
    },
    {
      id: "receive",
      name: "Receive",
      title: "In your hands, *as promised*",
      body: "Delivered to your door — the grade, packing and paperwork exactly as agreed.",
    },
  ] satisfies readonly StoryChapter[],
  chapterLabel: (position: number, total: number) => `Chapter ${position} of ${total}`,
  controlsLabel: "Chapters of the makhana story",
  railItemLabel: (position: number, name: string) => `Go to chapter ${position}: ${name}`,
  popHint: "Tap to pop a makhana",
  popCount: (count: number) => `${count} makhana popped`,
  /** Playful milestones; the last one turns play into an enquiry. */
  popMilestones: [
    { at: 5, message: "That’s a handful." },
    { at: 12, message: "You’d make a fine popper." },
    { at: 24, message: "Ready for the real thing?" },
  ],
  popCta: { href: ROUTES.enquire, label: "Enquire about fox nuts" } satisfies CallToAction,
} as const;

export const HOME_MANIFESTO = {
  eyebrow: "Who we are",
  statement:
    "Bharath Finds is a new-generation Indian export house. We exist because the best of India rarely reaches global buyers in a form they can trust.",
  aside:
    "Between India’s producers and buyers overseas sits a gap of distance, paperwork and trust. We close that gap.",
  cta: { href: ROUTES.about, label: "Read our story" } satisfies CallToAction,
} as const;

export const HOME_PILLARS = {
  eyebrow: "What we do",
  title: "We find it. We verify it. We *deliver it.*",
  items: [
    {
      verb: "Find",
      body: "We travel to the source and choose carefully — on site, in person, season by season, working directly with producers and cooperatives.",
      points: ["Discovery over volume", "Direct from producers", "Chosen season by season"],
      image: { src: aboutSource, alt: "Our team with a grower, inspecting young plants in the field" },
      tone: "sand",
    },
    {
      verb: "Verify",
      body: "Cleaned, dried and graded before anything is approved. Nothing ships until it meets the specification agreed with the buyer.",
      points: ["Sorted and graded by hand", "Independent lab reports, per lot", "Your specification, agreed upfront"],
      image: { src: aboutQuality, alt: "Technicians running quality checks in a clean sorting facility" },
      tone: "maroon",
    },
    {
      verb: "Deliver",
      body: "Food-safe materials, labelled cartons, sealed against damp — and out of port with the papers your market asks for.",
      points: ["Bulk or retail packs", "Phytosanitary certificate per shipment", "IEC, APEDA and FSSAI registered"],
      image: { src: aboutPacked, alt: "A packed export crate on a pallet, ready to ship" },
      tone: "stone",
    },
  ] satisfies readonly Pillar[],
} as const;

export const HOME_FEATURED = {
  eyebrow: "Featured find",
  title: "Fox nuts, from the *ponds of Bihar.*",
  formsLabel: "The forms we supply",
  primaryCtaLabel: "Enquire about fox nuts",
} as const;

export const HOME_JOURNEY = {
  eyebrow: "From pond to port",
  title: "Every find has an *origin.*",
  body: "Five stops, the same for every find. We show you each one, because it is the part most exporters leave out.",
  cta: { href: ROUTES.origins, label: "See the whole journey" } satisfies CallToAction,
  ctaTitle: "Know the journey, and you know the *product.*",
} as const;

export const HOME_ASSURANCE = {
  eyebrow: "Assurance",
  title: "Registered, licensed, *inspected.*",
  body: "The registrations that let us export from India legally, and the papers that travel with every consignment. Copies are shared on request.",
  cta: { href: ROUTES.assurance, label: "See our credentials" } satisfies CallToAction,
} as const;
