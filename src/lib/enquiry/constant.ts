import { SITE } from "@/content/site";
import type { EnquiryFormState } from "@/types/enquiry";

/** Form field names, shared by the form markup and the server action. */
export const ENQUIRY_FIELDS = {
  name: "name",
  email: "email",
  product: "product",
  message: "message",
  honeypot: "website",
  startedAt: "startedAt",
} as const;

export const ENQUIRY_LIMITS = {
  nameMin: 2,
  nameMax: 100,
  emailMax: 254,
  productMax: 120,
  messageMin: 10,
  messageMax: 5000,
  /** Submissions faster than this after the form appeared are treated as bots. */
  minFillTimeMs: 2500,
} as const;

export const ENQUIRY_RATE_LIMIT = {
  limit: 5,
  windowMs: 10 * 60 * 1000,
} as const;

export const ENQUIRY_VALIDATION_COPY = {
  nameRequired: "Please tell us your name.",
  nameLength: `Please use between ${ENQUIRY_LIMITS.nameMin} and ${ENQUIRY_LIMITS.nameMax} characters.`,
  emailRequired: "We need an email address to reply to.",
  emailInvalid: "That email address doesn’t look quite right.",
  productLength: `Please keep this under ${ENQUIRY_LIMITS.productMax} characters.`,
  messageRequired: "Tell us a little about what you need.",
  messageShort: `A few more details, please — at least ${ENQUIRY_LIMITS.messageMin} characters.`,
  messageLong: `Please keep your message under ${ENQUIRY_LIMITS.messageMax} characters.`,
} as const;

export const ENQUIRY_RESULT_COPY = {
  rateLimited: "You have sent several enquiries in a short time. Please wait a few minutes and try again.",
  notConfigured: `Our enquiry form is temporarily unavailable. Please email us at ${SITE.email}.`,
  sendFailed: `We couldn’t send your enquiry just now. Please try again, or email us at ${SITE.email}.`,
} as const;

export const MAILER_DEFAULTS = {
  to: SITE.email,
  from: `${SITE.name} <enquiries@bharathfinds.com>`,
  smtpPort: 587,
  resendEndpoint: "https://api.resend.com/emails",
} as const;

export const INITIAL_ENQUIRY_STATE: EnquiryFormState = { status: "idle" };
