import type {
  EnquiryFieldErrors,
  EnquiryInput,
  EnquirySpamSignals,
  EnquiryValidationResult,
} from "@/types/enquiry";

import { ENQUIRY_FIELDS, ENQUIRY_LIMITS, ENQUIRY_VALIDATION_COPY as COPY } from "./constant";

/** Pragmatic check: something@something.tld, no spaces. The real test is whether our reply arrives. */
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function readString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

export function readEnquiryFormData(formData: FormData): EnquiryInput {
  return {
    name: readString(formData, ENQUIRY_FIELDS.name),
    email: readString(formData, ENQUIRY_FIELDS.email),
    product: readString(formData, ENQUIRY_FIELDS.product),
    message: readString(formData, ENQUIRY_FIELDS.message),
  };
}

export function readSpamSignals(formData: FormData): EnquirySpamSignals {
  const startedAt = Number.parseInt(readString(formData, ENQUIRY_FIELDS.startedAt), 10);
  return {
    honeypot: readString(formData, ENQUIRY_FIELDS.honeypot),
    startedAt: Number.isFinite(startedAt) ? startedAt : null,
  };
}

/** Bots fill hidden fields and submit instantly. A missing timestamp (no JavaScript) is not held against anyone. */
export function isLikelySpam({ honeypot, startedAt }: EnquirySpamSignals, now: number): boolean {
  if (honeypot.trim() !== "") return true;
  return startedAt !== null && now - startedAt < ENQUIRY_LIMITS.minFillTimeMs;
}

export function normaliseEnquiry(input: EnquiryInput): EnquiryInput {
  return {
    name: input.name.trim().replace(/\s+/g, " "),
    email: input.email.trim().toLowerCase(),
    product: input.product.trim().replace(/\s+/g, " "),
    message: input.message.trim(),
  };
}

export function validateEnquiry(input: EnquiryInput): EnquiryValidationResult {
  const data = normaliseEnquiry(input);
  const fieldErrors: EnquiryFieldErrors = {};

  if (!data.name) fieldErrors.name = COPY.nameRequired;
  else if (data.name.length < ENQUIRY_LIMITS.nameMin || data.name.length > ENQUIRY_LIMITS.nameMax) {
    fieldErrors.name = COPY.nameLength;
  }

  if (!data.email) fieldErrors.email = COPY.emailRequired;
  else if (data.email.length > ENQUIRY_LIMITS.emailMax || !EMAIL_PATTERN.test(data.email)) {
    fieldErrors.email = COPY.emailInvalid;
  }

  if (data.product.length > ENQUIRY_LIMITS.productMax) fieldErrors.product = COPY.productLength;

  if (!data.message) fieldErrors.message = COPY.messageRequired;
  else if (data.message.length < ENQUIRY_LIMITS.messageMin) fieldErrors.message = COPY.messageShort;
  else if (data.message.length > ENQUIRY_LIMITS.messageMax) fieldErrors.message = COPY.messageLong;

  return Object.keys(fieldErrors).length > 0 ? { ok: false, fieldErrors } : { ok: true, data };
}
