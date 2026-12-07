import type { Credential } from "@/content/credentials";

/**
 * The credential groups the Assurance page shows, in order: each as a numbered section, and as a count in the hero.
 * "consignment" (02 · With every consignment, "Papers that travel") is hidden for now: uncomment it to bring the
 * section and its hero count back.
 */
export const SHOWN_CREDENTIAL_GROUPS: ReadonlyArray<Credential["group"]> = [
  "registration",
  // "consignment",
];
