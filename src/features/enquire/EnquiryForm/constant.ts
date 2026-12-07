import { ENQUIRE_TOPICS, type EnquireTopic } from "@/constants/routes";
import { SITE } from "@/content/site";
import type { EnquiryField } from "@/types/enquiry";

export const ENQUIRY_FORM_TEST_IDS = {
  form: "enquiry-form",
  input: (field: EnquiryField) => `enquiry-form-input-${field}`,
  error: (field: EnquiryField) => `enquiry-form-error-${field}`,
  submit: "enquiry-form-submit",
  banner: "enquiry-form-banner",
  success: "enquiry-form-success",
  reset: "enquiry-form-reset",
  shimmer: "enquiry-form-shimmer",
  counter: "enquiry-form-message-counter",
} as const;

/** Display order; also the order focus moves to the first invalid field. */
export const ENQUIRY_FIELD_ORDER: readonly EnquiryField[] = ["name", "email", "product", "message"];

export const ENQUIRY_FORM_COPY = {
  labels: {
    name: "Your name",
    email: "Email",
    product: "Product (optional)",
    message: "Your query",
  },
  placeholders: {
    name: "Full name",
    email: "you@company.com",
    product: "Fox nuts, or something else",
    message: "Quantity, grade, destination market and timelines",
  },
  submit: "Send enquiry",
  submitting: "Sending…",
  privacy: "We use your details only to reply to this enquiry.",
  successTitle: "Thank you — your enquiry is *on its way.*",
  successBody: "We’ll be in touch at the email address you gave us.",
  sendAnother: "Send another enquiry",
  emailFallback: "Email us instead",
  honeypotLabel: "Leave this field empty",
} as const;

/** Message prefilled when /enquire is opened with a known ?topic=. */
export const ENQUIRE_TOPIC_MESSAGES: Record<EnquireTopic, string> = {
  [ENQUIRE_TOPICS.documents]:
    "Please share copies of your registrations and certificates, and the documents that travel with a consignment.",
};

export const OTHER_PRODUCT_OPTION = "Something else";

export const FALLBACK_EMAIL = SITE.email;
