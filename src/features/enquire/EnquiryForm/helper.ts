import type { EnquiryField, EnquiryFieldErrors, EnquiryInput } from "@/types/enquiry";
import { isKnownTopic } from "@/utils/url";

import { ENQUIRE_TOPIC_MESSAGES, ENQUIRY_FIELD_ORDER } from "./constant";

export const EMPTY_ENQUIRY: EnquiryInput = { name: "", email: "", product: "", message: "" };

/** Prefill from the query string: ?product=Fox%20Nuts and/or ?topic=documents. */
export function getInitialValues(product: string | null, topic: string | null): EnquiryInput {
  return {
    ...EMPTY_ENQUIRY,
    product: product?.trim() ?? "",
    message: isKnownTopic(topic) ? ENQUIRE_TOPIC_MESSAGES[topic] : "",
  };
}

type VisibleErrorInput = {
  client: EnquiryFieldErrors;
  server: EnquiryFieldErrors;
  /** Fields edited since the last submit: their server errors are stale and hidden. */
  edited: ReadonlySet<EnquiryField>;
};

export function getVisibleErrors({ client, server, edited }: VisibleErrorInput): EnquiryFieldErrors {
  const visible: EnquiryFieldErrors = {};
  for (const field of ENQUIRY_FIELD_ORDER) {
    const message = client[field] ?? (edited.has(field) ? undefined : server[field]);
    if (message) visible[field] = message;
  }
  return visible;
}

export function getFirstInvalidField(errors: EnquiryFieldErrors): EnquiryField | null {
  return ENQUIRY_FIELD_ORDER.find((field) => Boolean(errors[field])) ?? null;
}

export function withoutField(errors: EnquiryFieldErrors, field: EnquiryField): EnquiryFieldErrors {
  if (!(field in errors)) return errors;
  const next = { ...errors };
  delete next[field];
  return next;
}
