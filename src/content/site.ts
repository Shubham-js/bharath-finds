import { ROUTES } from "@/constants/routes";
import type { NavItem } from "@/types/content";

export const SITE = {
  name: "Bharath Finds",
  tagline: "The world finds India. We find what matters.",
  description:
    "Bharath Finds is a new-generation Indian export house. We find the best of what India grows, verify it, and deliver it to your market.",
  email: "support@bharathfinds.com",
  url: "https://bharathfinds.com",
  locale: "en_GB",
} as const;

export const PRIMARY_NAV: readonly NavItem[] = [
  { href: ROUTES.about, label: "About us" },
  { href: ROUTES.finds, label: "Finds" },
  { href: ROUTES.assurance, label: "Assurance" },
  { href: ROUTES.origins, label: "Origins" },
];

export const ENQUIRE_NAV: NavItem = { href: ROUTES.enquire, label: "Enquire" };

/** Routes whose first screen is maroon, so the header starts light-on-dark. */
export const DARK_HERO_ROUTES: readonly string[] = [ROUTES.origins];

export const MARQUEE_PHRASES = [
  "Sourced in India",
  "Shipped worldwide",
  "Uncompromised quality",
] as const;

export const CLOSING_CTA = {
  eyebrow: "Start a conversation",
  title: "Have something in mind? *Let’s find it.*",
  body: "Tell us the product, grade, quantity and destination market. Ask about anything, including products not yet listed.",
  cta: { href: ROUTES.enquire, label: "Start an enquiry" },
  emailLabel: "Or write to us at",
} as const;

export const FOOTER = {
  statement: "The world finds India. *We find what matters.*",
  navHeading: "Explore",
  contactHeading: "Contact",
  promise: "Sourced in India · Shipped worldwide",
  backToTop: "Back to top",
  rights: "All rights reserved.",
  credit: {
    prefix: "Managed by",
    name: "Shubham Jain",
    href: "https://www.linkedin.com/in/shubham-js/",
    label: "Shubham Jain on LinkedIn (opens in a new tab)",
  },
} as const;
