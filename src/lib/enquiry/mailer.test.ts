import { afterEach, describe, expect, it, vi } from "vitest";

import type { EmailMessage } from "@/types/enquiry";

import { MAILER_DEFAULTS } from "./constant";
import { MailerError, resolveMailerConfig, sendEmail, type MailerConfig, type MailerDeps } from "./mailer";

const MESSAGE: EmailMessage = {
  to: "team@bharathfinds.com",
  from: "Bharath Finds <enquiries@bharathfinds.com>",
  replyTo: "asha@buyer.com",
  subject: "New enquiry",
  text: "Hello",
  html: "<p>Hello</p>",
};

function deps(overrides: Partial<MailerDeps> = {}): MailerDeps {
  return {
    fetch: vi.fn<typeof fetch>().mockResolvedValue(new Response(null, { status: 200 })),
    createSmtpTransport: vi.fn().mockResolvedValue({ sendMail: vi.fn().mockResolvedValue({}) }),
    ...overrides,
  };
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("resolveMailerConfig", () => {
  it("prefers Resend when an API key is set", () => {
    expect(resolveMailerConfig({ RESEND_API_KEY: "re_123", SMTP_HOST: "smtp.x", CONTACT_TO_EMAIL: "sales@x.com" })).toEqual({
      transport: "resend",
      apiKey: "re_123",
      from: MAILER_DEFAULTS.from,
      to: "sales@x.com",
    });
  });

  it("uses SMTP when host and credentials are set, defaulting to port 587 with STARTTLS", () => {
    expect(
      resolveMailerConfig({ SMTP_HOST: "smtp.x", SMTP_USER: "u", SMTP_PASSWORD: "p", CONTACT_FROM_EMAIL: "Team <t@x.com>" }),
    ).toEqual({
      transport: "smtp",
      host: "smtp.x",
      port: 587,
      secure: false,
      user: "u",
      password: "p",
      from: "Team <t@x.com>",
      to: MAILER_DEFAULTS.to,
    });
  });

  it("infers implicit TLS on port 465 and honours an explicit SMTP_SECURE", () => {
    const base = { SMTP_HOST: "h", SMTP_USER: "u", SMTP_PASSWORD: "p" };
    expect(resolveMailerConfig({ ...base, SMTP_PORT: "465" })).toMatchObject({ port: 465, secure: true });
    expect(resolveMailerConfig({ ...base, SMTP_PORT: "465", SMTP_SECURE: "false" })).toMatchObject({ secure: false });
  });

  it("falls back to logging outside production", () => {
    expect(resolveMailerConfig({ NODE_ENV: "development" })).toMatchObject({ transport: "log" });
  });

  it("returns null in production when nothing is configured", () => {
    expect(resolveMailerConfig({ NODE_ENV: "production", SMTP_HOST: "h" })).toBeNull();
  });
});

describe("sendEmail", () => {
  it("posts to Resend with the reply-to set to the enquirer", async () => {
    const injected = deps();
    const config: MailerConfig = { transport: "resend", apiKey: "re_123", from: MESSAGE.from, to: MESSAGE.to };

    await sendEmail(MESSAGE, config, injected);

    const [url, init] = vi.mocked(injected.fetch).mock.calls[0];
    expect(url).toBe(MAILER_DEFAULTS.resendEndpoint);
    expect(init?.headers).toMatchObject({ Authorization: "Bearer re_123" });
    expect(JSON.parse(String(init?.body))).toMatchObject({ to: [MESSAGE.to], reply_to: MESSAGE.replyTo });
  });

  it("raises a MailerError when Resend rejects the message", async () => {
    const injected = deps({ fetch: vi.fn<typeof fetch>().mockResolvedValue(new Response(null, { status: 422 })) });
    const config: MailerConfig = { transport: "resend", apiKey: "k", from: "f", to: "t" };

    await expect(sendEmail(MESSAGE, config, injected)).rejects.toThrow(MailerError);
  });

  it("sends through the SMTP transport", async () => {
    const sendMail = vi.fn().mockResolvedValue({});
    const injected = deps({ createSmtpTransport: vi.fn().mockResolvedValue({ sendMail }) });
    const config: MailerConfig = {
      transport: "smtp",
      host: "h",
      port: 587,
      secure: false,
      user: "u",
      password: "p",
      from: MESSAGE.from,
      to: MESSAGE.to,
    };

    await sendEmail(MESSAGE, config, injected);
    expect(sendMail).toHaveBeenCalledWith(MESSAGE);
  });

  it("wraps SMTP failures in a MailerError", async () => {
    const injected = deps({ createSmtpTransport: vi.fn().mockRejectedValue(new Error("ECONNREFUSED")) });
    const config: MailerConfig = {
      transport: "smtp",
      host: "h",
      port: 587,
      secure: false,
      user: "u",
      password: "p",
      from: "f",
      to: "t",
    };

    await expect(sendEmail(MESSAGE, config, injected)).rejects.toThrow("SMTP delivery failed");
  });

  it("logs the enquiry when no transport is configured", async () => {
    const info = vi.spyOn(console, "info").mockImplementation(() => undefined);

    await sendEmail(MESSAGE, { transport: "log", from: MESSAGE.from, to: MESSAGE.to }, deps());

    expect(info).toHaveBeenCalledOnce();
    expect(JSON.parse(String(info.mock.calls[0][0]))).toMatchObject({ event: "enquiry.preview", subject: "New enquiry" });
  });
});
