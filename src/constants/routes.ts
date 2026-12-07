export const ROUTES = {
  home: "/",
  about: "/about",
  finds: "/finds",
  assurance: "/assurance",
  origins: "/origins",
  enquire: "/enquire",
} as const;

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES];

/** Query keys understood by /enquire to prefill the form. */
export const ENQUIRE_QUERY = {
  product: "product",
  topic: "topic",
} as const;

export const ENQUIRE_TOPICS = {
  documents: "documents",
} as const;

export type EnquireTopic = (typeof ENQUIRE_TOPICS)[keyof typeof ENQUIRE_TOPICS];
