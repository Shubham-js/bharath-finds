import { describe, expect, it } from "vitest";

import { ENQUIRY_LIMITS, ENQUIRY_VALIDATION_COPY as COPY } from "./constant";
import {
  isLikelySpam,
  normaliseEnquiry,
  readEnquiryFormData,
  readSpamSignals,
  validateEnquiry,
} from "./validation";

const VALID = {
  name: "Asha Rao",
  email: "asha@buyer.com",
  product: "Fox Nuts",
  message: "20 tonnes, large grade, to Rotterdam in March.",
};

function formDataFrom(entries: Record<string, string>): FormData {
  const formData = new FormData();
  Object.entries(entries).forEach(([key, value]) => formData.set(key, value));
  return formData;
}

describe("readEnquiryFormData", () => {
  it("reads each field as a string and defaults missing fields to empty", () => {
    expect(readEnquiryFormData(formDataFrom({ name: "Asha", email: "a@b.co" }))).toEqual({
      name: "Asha",
      email: "a@b.co",
      product: "",
      message: "",
    });
  });

  it("ignores non-string entries such as files", () => {
    const formData = new FormData();
    formData.set("name", new Blob(["x"]));
    expect(readEnquiryFormData(formData).name).toBe("");
  });
});

describe("readSpamSignals", () => {
  it("parses the timestamp and honeypot", () => {
    expect(readSpamSignals(formDataFrom({ website: "", startedAt: "1700000000000" }))).toEqual({
      honeypot: "",
      startedAt: 1700000000000,
    });
  });

  it("treats a missing or garbled timestamp as unknown", () => {
    expect(readSpamSignals(formDataFrom({ startedAt: "soon" })).startedAt).toBeNull();
    expect(readSpamSignals(new FormData()).startedAt).toBeNull();
  });
});

describe("isLikelySpam", () => {
  const now = 1_000_000;

  it("flags a filled honeypot", () => {
    expect(isLikelySpam({ honeypot: "https://spam.example", startedAt: null }, now)).toBe(true);
  });

  it("flags submissions faster than a person could type", () => {
    expect(isLikelySpam({ honeypot: "", startedAt: now - 500 }, now)).toBe(true);
  });

  it("accepts a normal submission", () => {
    expect(isLikelySpam({ honeypot: "", startedAt: now - ENQUIRY_LIMITS.minFillTimeMs }, now)).toBe(false);
  });

  it("does not penalise visitors without JavaScript", () => {
    expect(isLikelySpam({ honeypot: "", startedAt: null }, now)).toBe(false);
  });
});

describe("normaliseEnquiry", () => {
  it("trims, collapses whitespace and lowercases the email", () => {
    expect(
      normaliseEnquiry({ name: "  Asha   Rao ", email: " Asha@Buyer.COM ", product: " Fox  Nuts ", message: "  Hi there  " }),
    ).toEqual({ name: "Asha Rao", email: "asha@buyer.com", product: "Fox Nuts", message: "Hi there" });
  });
});

describe("validateEnquiry", () => {
  it("accepts a complete enquiry and returns normalised data", () => {
    const result = validateEnquiry({ ...VALID, email: " ASHA@buyer.com " });
    expect(result).toEqual({ ok: true, data: { ...VALID, email: "asha@buyer.com" } });
  });

  it("treats the product as optional", () => {
    expect(validateEnquiry({ ...VALID, product: "" }).ok).toBe(true);
  });

  it("reports every missing required field", () => {
    expect(validateEnquiry({ name: " ", email: "", product: "", message: "" })).toEqual({
      ok: false,
      fieldErrors: {
        name: COPY.nameRequired,
        email: COPY.emailRequired,
        message: COPY.messageRequired,
      },
    });
  });

  it("rejects malformed values", () => {
    const result = validateEnquiry({
      name: "A",
      email: "asha@buyer",
      product: "x".repeat(ENQUIRY_LIMITS.productMax + 1),
      message: "Hi",
    });
    expect(result).toEqual({
      ok: false,
      fieldErrors: {
        name: COPY.nameLength,
        email: COPY.emailInvalid,
        product: COPY.productLength,
        message: COPY.messageShort,
      },
    });
  });

  it("rejects an overly long message and email", () => {
    const result = validateEnquiry({
      ...VALID,
      email: `${"a".repeat(250)}@b.com`,
      message: "x".repeat(ENQUIRY_LIMITS.messageMax + 1),
    });
    expect(result).toEqual({
      ok: false,
      fieldErrors: { email: COPY.emailInvalid, message: COPY.messageLong },
    });
  });
});
