import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ENQUIRY_LIMITS, ENQUIRY_RATE_LIMIT, ENQUIRY_RESULT_COPY } from "@/lib/enquiry/constant";
import type { EnquiryFormState } from "@/types/enquiry";

const mocks = vi.hoisted(() => ({
  headers: vi.fn(),
  sendEmail: vi.fn(),
  resolveMailerConfig: vi.fn(),
}));

vi.mock("next/headers", () => ({ headers: mocks.headers }));
vi.mock("@/lib/enquiry/mailer", () => ({
  sendEmail: mocks.sendEmail,
  resolveMailerConfig: mocks.resolveMailerConfig,
}));

const IDLE: EnquiryFormState = { status: "idle" };
const NOW = 1_700_000_000_000;
const LOG_CONFIG = { transport: "log", from: "Bharath Finds <x@y.com>", to: "team@bharathfinds.com" };

let ipCounter = 0;

function enquiryForm(overrides: Record<string, string> = {}): FormData {
  const formData = new FormData();
  const fields = {
    name: "Asha Rao",
    email: "asha@buyer.com",
    product: "Fox Nuts",
    message: "20 tonnes, large grade, to Rotterdam.",
    website: "",
    startedAt: String(NOW - ENQUIRY_LIMITS.minFillTimeMs - 1000),
    ...overrides,
  };
  Object.entries(fields).forEach(([key, value]) => formData.set(key, value));
  return formData;
}

async function loadAction() {
  const { submitEnquiry } = await import("./actions");
  return submitEnquiry;
}

beforeEach(() => {
  vi.spyOn(Date, "now").mockReturnValue(NOW);
  vi.spyOn(console, "info").mockImplementation(() => undefined);
  vi.spyOn(console, "warn").mockImplementation(() => undefined);
  vi.spyOn(console, "error").mockImplementation(() => undefined);
  // A fresh client address per test keeps the module-level rate limiter independent between tests.
  ipCounter += 1;
  mocks.headers.mockResolvedValue(new Headers({ "x-forwarded-for": `203.0.113.${ipCounter}` }));
  mocks.resolveMailerConfig.mockReturnValue(LOG_CONFIG);
  mocks.sendEmail.mockResolvedValue(undefined);
});

afterEach(() => {
  vi.restoreAllMocks();
  mocks.sendEmail.mockReset();
});

describe("submitEnquiry", () => {
  it("delivers a valid enquiry with the enquirer as reply-to", async () => {
    const submitEnquiry = await loadAction();

    await expect(submitEnquiry(IDLE, enquiryForm())).resolves.toEqual({ status: "success" });
    expect(mocks.sendEmail).toHaveBeenCalledWith(
      expect.objectContaining({
        to: LOG_CONFIG.to,
        from: LOG_CONFIG.from,
        replyTo: "asha@buyer.com",
        subject: "New enquiry from Asha Rao — Fox Nuts",
      }),
      LOG_CONFIG,
    );
  });

  it("returns field errors without sending when the input is invalid", async () => {
    const submitEnquiry = await loadAction();

    const state = await submitEnquiry(IDLE, enquiryForm({ email: "not-an-email" }));

    expect(state).toMatchObject({ status: "invalid", fieldErrors: { email: expect.any(String) } });
    expect(mocks.sendEmail).not.toHaveBeenCalled();
  });

  it("quietly accepts but drops submissions that trip the honeypot", async () => {
    const submitEnquiry = await loadAction();

    await expect(submitEnquiry(IDLE, enquiryForm({ website: "http://spam" }))).resolves.toEqual({ status: "success" });
    expect(mocks.sendEmail).not.toHaveBeenCalled();
  });

  it("drops submissions sent faster than a person could fill the form", async () => {
    const submitEnquiry = await loadAction();

    await submitEnquiry(IDLE, enquiryForm({ startedAt: String(NOW - 200) }));
    expect(mocks.sendEmail).not.toHaveBeenCalled();
  });

  it("rate-limits repeated submissions from one client", async () => {
    const submitEnquiry = await loadAction();

    for (let attempt = 0; attempt < ENQUIRY_RATE_LIMIT.limit; attempt += 1) {
      await submitEnquiry(IDLE, enquiryForm());
    }

    await expect(submitEnquiry(IDLE, enquiryForm())).resolves.toEqual({
      status: "error",
      message: ENQUIRY_RESULT_COPY.rateLimited,
    });
  });

  it("reports when no mail transport is configured", async () => {
    mocks.resolveMailerConfig.mockReturnValue(null);
    const submitEnquiry = await loadAction();

    await expect(submitEnquiry(IDLE, enquiryForm())).resolves.toEqual({
      status: "error",
      message: ENQUIRY_RESULT_COPY.notConfigured,
    });
  });

  it("reports a delivery failure without leaking the reason", async () => {
    mocks.sendEmail.mockRejectedValue(new Error("SMTP 535 authentication failed"));
    const submitEnquiry = await loadAction();

    await expect(submitEnquiry(IDLE, enquiryForm())).resolves.toEqual({
      status: "error",
      message: ENQUIRY_RESULT_COPY.sendFailed,
    });
  });

  it("logs non-Error failures too", async () => {
    mocks.sendEmail.mockRejectedValue("boom");
    const submitEnquiry = await loadAction();

    await expect(submitEnquiry(IDLE, enquiryForm())).resolves.toMatchObject({ status: "error" });
    expect(console.error).toHaveBeenCalledWith(expect.stringContaining("boom"));
  });
});
