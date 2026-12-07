import { ROUTES } from "@/constants/routes";
import type { CallToAction } from "@/types/content";

/** Per-route metadata, kept in one place so titles and descriptions stay consistent. */
export const PAGE_META = {
  about: {
    title: "About us",
    description:
      "A bridge between India’s producers and the world. How Bharath Finds sources, verifies and ships the best of what India grows.",
  },
  finds: {
    title: "Finds",
    description:
      "A growing, curated portfolio of products sourced from across India, starting with hand-popped fox nuts from Bihar.",
  },
  assurance: {
    title: "Assurance",
    description:
      "Registered, licensed, inspected. The export registrations we hold and the papers that travel with every consignment.",
  },
  origins: {
    title: "Origins",
    description:
      "Every find has an origin. Follow the journey from pond to port: grown, harvested, sorted, packed and shipped.",
  },
  enquire: {
    title: "Enquire",
    description:
      "Tell us what you need — product, quantity, grade, destination market and timelines — and we will find it.",
  },
} as const;

export const FINDS_PAGE = {
  eyebrow: "The finds",
  titleLines: ["The *Finds*"],
  lead: "A growing, curated portfolio of products sourced from across India. Ask about anything, including products not yet listed.",
  stats: [
    { label: "Approach", value: "Discovery over volume" },
    { label: "Sourcing", value: "Direct from producers" },
    { label: "Not listed?", value: "We source on request" },
  ],
  request: {
    eyebrow: "Your next find",
    title: "Looking for something *else?*",
    body: "We source on request. Tell us the product, grade and destination market, and we will go and find it — then verify it before anything ships.",
    cta: { href: ROUTES.enquire, label: "Request a find" } satisfies CallToAction,
  },
} as const;

export const ASSURANCE_PAGE = {
  eyebrow: "Assurance",
  titleLines: ["Registered,", "licensed, *inspected.*"],
  lead: "The registrations that let us export from India legally, and the papers that travel with every consignment. We share copies with buyers on request.",
  groups: {
    registration: {
      eyebrow: "Registrations we hold",
      title: "Licensed to *export.*",
    },
    consignment: {
      eyebrow: "With every consignment",
      title: "Papers that *travel.*",
    },
  },
  referenceLabel: "Reference",
  clearance: {
    eyebrow: "How a consignment clears",
    title: "Checked before it *leaves.*",
    steps: [
      { title: "Specification agreed", body: "Grade, moisture, packing and documents are fixed with you before we source." },
      { title: "Tested per lot", body: "Independent labs report on moisture, residue and contaminants." },
      { title: "Certified per shipment", body: "Plant quarantine issues the phytosanitary certificate for your market." },
      { title: "Papers travel with it", body: "Every document goes with the consignment, and to you in advance." },
    ],
  },
  documents: {
    title: "Copies of any certificate, *before you order.*",
    body: "Copies of any certificate, and the documents for a specific shipment, are available before you place an order.",
    ctaLabel: "Request our documents",
  },
} as const;

export const ORIGINS_PAGE = {
  eyebrow: "Origins",
  titleLines: ["Every find", "has an *origin.*"],
  lead: "We show you the journey because it is the part most exporters leave out.",
  narrative: [
    "Most buyers meet a product at the end: a carton on a pallet, a specification on paper. You rarely see the field it grew in, the hands that picked it, or the room where it was dried.",
    "We think that is where trust comes from. If you can see where a find begins and every step it takes to reach you, you can judge for yourself whether it was done properly, long before the first order.",
  ],
  quote: "Know the journey, and you know the *product.*",
  journey: {
    eyebrow: "The journey",
    title: "Five stops, from *pond to port.*",
  },
  current: {
    eyebrow: "Current origin",
    titleTemplate: "{name}, from *{region}.*",
    cta: { href: ROUTES.finds, label: "See the find" } satisfies CallToAction,
  },
} as const;

export const ENQUIRE_PAGE = {
  eyebrow: "Enquire",
  titleLines: ["Tell us what", "*you need.*"],
  lead: "Quantity, grade, destination market and timelines — the more we know, the better we can find it.",
} as const;

export const NOT_FOUND_PAGE = {
  eyebrow: "Error 404",
  title: "This find is still *out in the field.*",
  body: "The page you are looking for has moved, or never existed. Let’s get you back on the path.",
  primaryCta: { href: ROUTES.home, label: "Back to home" } satisfies CallToAction,
  secondaryCta: { href: ROUTES.finds, label: "Explore our finds" } satisfies CallToAction,
} as const;
