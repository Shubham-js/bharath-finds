import "server-only";

import { logger } from "@/lib/logger";
import type { EmailMessage } from "@/types/enquiry";

import { MAILER_DEFAULTS } from "./constant";

type Env = Readonly<Record<string, string | undefined>>;

export type MailerConfig =
  | { transport: "resend"; apiKey: string; from: string; to: string }
  | {
      transport: "smtp";
      host: string;
      port: number;
      secure: boolean;
      user: string;
      password: string;
      from: string;
      to: string;
    }
  | { transport: "log"; from: string; to: string };

export class MailerError extends Error {
  constructor(message: string, options?: { cause?: unknown }) {
    super(message, options);
    this.name = "MailerError";
  }
}

/**
 * Picks the delivery method from the environment:
 * RESEND_API_KEY → Resend; SMTP_HOST + SMTP_USER + SMTP_PASSWORD → SMTP;
 * otherwise, outside production, enquiries are logged so the form can be tried locally.
 * Returns null in production when nothing is configured.
 */
export function resolveMailerConfig(env: Env): MailerConfig | null {
  const to = env.CONTACT_TO_EMAIL?.trim() || MAILER_DEFAULTS.to;
  const from = env.CONTACT_FROM_EMAIL?.trim() || MAILER_DEFAULTS.from;

  if (env.RESEND_API_KEY) {
    return { transport: "resend", apiKey: env.RESEND_API_KEY, from, to };
  }

  if (env.SMTP_HOST && env.SMTP_USER && env.SMTP_PASSWORD) {
    const port = Number.parseInt(env.SMTP_PORT ?? "", 10) || MAILER_DEFAULTS.smtpPort;
    return {
      transport: "smtp",
      host: env.SMTP_HOST,
      port,
      secure: env.SMTP_SECURE ? env.SMTP_SECURE === "true" : port === 465,
      user: env.SMTP_USER,
      password: env.SMTP_PASSWORD,
      from,
      to,
    };
  }

  return env.NODE_ENV === "production" ? null : { transport: "log", from, to };
}

type SmtpTransporter = {
  sendMail: (message: {
    from: string;
    to: string;
    replyTo: string;
    subject: string;
    text: string;
    html: string;
  }) => Promise<unknown>;
};

export type MailerDeps = {
  fetch: typeof fetch;
  createSmtpTransport: (config: Extract<MailerConfig, { transport: "smtp" }>) => Promise<SmtpTransporter>;
};

async function createNodemailerTransport(
  config: Extract<MailerConfig, { transport: "smtp" }>,
): Promise<SmtpTransporter> {
  const nodemailer = await import("nodemailer");
  return nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: { user: config.user, pass: config.password },
  });
}

const DEFAULT_DEPS: MailerDeps = {
  fetch: (...args) => fetch(...args),
  createSmtpTransport: createNodemailerTransport,
};

export async function sendEmail(message: EmailMessage, config: MailerConfig, deps: MailerDeps = DEFAULT_DEPS) {
  switch (config.transport) {
    case "resend": {
      const response = await deps.fetch(MAILER_DEFAULTS.resendEndpoint, {
        method: "POST",
        headers: { Authorization: `Bearer ${config.apiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: message.from,
          to: [message.to],
          reply_to: message.replyTo,
          subject: message.subject,
          text: message.text,
          html: message.html,
        }),
      });
      if (!response.ok) {
        throw new MailerError(`Resend rejected the message with status ${response.status}`);
      }
      return;
    }

    case "smtp": {
      try {
        const transporter = await deps.createSmtpTransport(config);
        await transporter.sendMail(message);
      } catch (cause) {
        throw new MailerError("SMTP delivery failed", { cause });
      }
      return;
    }

    case "log": {
      logger.info("enquiry.preview", {
        note: "No mail transport configured; set RESEND_API_KEY or SMTP_* to deliver enquiries.",
        to: message.to,
        replyTo: message.replyTo,
        subject: message.subject,
        text: message.text,
      });
      return;
    }
  }
}
