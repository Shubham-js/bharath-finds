"use server";

import { headers } from "next/headers";

import { ENQUIRY_RATE_LIMIT, ENQUIRY_RESULT_COPY } from "@/lib/enquiry/constant";
import { buildEnquiryEmail } from "@/lib/enquiry/emailTemplate";
import { resolveMailerConfig, sendEmail } from "@/lib/enquiry/mailer";
import { resolveRateLimiter } from "@/lib/enquiry/rateLimit";
import { isLikelySpam, readEnquiryFormData, readSpamSignals, validateEnquiry } from "@/lib/enquiry/validation";
import { logger } from "@/lib/logger";
import { getClientIp } from "@/lib/request";
import type { EnquiryFormState } from "@/types/enquiry";

/** Shared across instances when Upstash Redis is configured; otherwise per process. */
const rateLimiter = resolveRateLimiter(process.env, ENQUIRY_RATE_LIMIT);

/**
 * Receives the enquiry form. Order matters: drop bots quietly, validate, rate-limit per
 * client, then deliver. Bots get a success response so they learn nothing.
 */
export async function submitEnquiry(_previous: EnquiryFormState, formData: FormData): Promise<EnquiryFormState> {
  const now = Date.now();

  if (isLikelySpam(readSpamSignals(formData), now)) {
    logger.warn("enquiry.spam_dropped");
    return { status: "success" };
  }

  const result = validateEnquiry(readEnquiryFormData(formData));
  if (!result.ok) return { status: "invalid", fieldErrors: result.fieldErrors };

  const clientIp = getClientIp(await headers());
  if (!(await rateLimiter.check(clientIp)).allowed) {
    logger.warn("enquiry.rate_limited");
    return { status: "error", message: ENQUIRY_RESULT_COPY.rateLimited };
  }

  const config = resolveMailerConfig(process.env);
  if (!config) {
    logger.error("enquiry.mailer_not_configured");
    return { status: "error", message: ENQUIRY_RESULT_COPY.notConfigured };
  }

  const enquiry = result.data;
  const content = buildEnquiryEmail(enquiry, { receivedAt: new Date(now) });

  try {
    await sendEmail({ ...content, to: config.to, from: config.from, replyTo: enquiry.email }, config);
    logger.info("enquiry.sent", { transport: config.transport });
    return { status: "success" };
  } catch (error) {
    logger.error("enquiry.send_failed", {
      transport: config.transport,
      reason: error instanceof Error ? error.message : String(error),
    });
    return { status: "error", message: ENQUIRY_RESULT_COPY.sendFailed };
  }
}
