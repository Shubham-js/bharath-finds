import { SITE } from "@/content/site";
import type { EnquiryInput } from "@/types/enquiry";
import { escapeHtml } from "@/utils/text";

type TemplateMeta = {
  receivedAt: Date;
};

type EnquiryEmailContent = {
  subject: string;
  text: string;
  html: string;
};

const PRODUCT_FALLBACK = "Not specified";

const BRAND = {
  maroon: "#4a1e2b",
  beige: "#f2ede3",
  paper: "#fbf8f2",
  muted: "#7a5a63",
  line: "#e4dccd",
} as const;

export function buildEnquirySubject({ name, product }: EnquiryInput): string {
  return product ? `New enquiry from ${name} — ${product}` : `New enquiry from ${name}`;
}

function formatReceivedAt(date: Date): string {
  return new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeStyle: "short", timeZone: "UTC" }).format(date) + " UTC";
}

/** Plain-text and HTML versions of an enquiry. Every user-supplied value is escaped before it reaches HTML. */
export function buildEnquiryEmail(enquiry: EnquiryInput, { receivedAt }: TemplateMeta): EnquiryEmailContent {
  const product = enquiry.product || PRODUCT_FALLBACK;
  const received = formatReceivedAt(receivedAt);

  const text = [
    `New enquiry via ${SITE.url}`,
    "",
    `Name: ${enquiry.name}`,
    `Email: ${enquiry.email}`,
    `Product: ${product}`,
    `Received: ${received}`,
    "",
    enquiry.message,
    "",
    `Reply to this email to respond to ${enquiry.name} directly.`,
  ].join("\n");

  const rows: Array<[string, string]> = [
    ["Name", escapeHtml(enquiry.name)],
    ["Email", `<a href="mailto:${escapeHtml(enquiry.email)}" style="color:${BRAND.maroon}">${escapeHtml(enquiry.email)}</a>`],
    ["Product", escapeHtml(product)],
    ["Received", escapeHtml(received)],
  ];

  const html = `<!doctype html>
<html lang="en">
  <body style="margin:0;padding:32px 16px;background:${BRAND.beige};font-family:Helvetica,Arial,sans-serif;color:${BRAND.maroon}">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:${BRAND.paper};border-radius:16px;overflow:hidden">
      <tr><td style="background:${BRAND.maroon};padding:28px 32px;color:${BRAND.beige};font-family:Georgia,serif;font-size:22px">${escapeHtml(SITE.name)} · New enquiry</td></tr>
      <tr><td style="padding:28px 32px 8px">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
          ${rows
            .map(
              ([label, value]) =>
                `<tr><td style="padding:10px 0;border-bottom:1px solid ${BRAND.line};font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:${BRAND.muted};width:120px">${label}</td><td style="padding:10px 0;border-bottom:1px solid ${BRAND.line};font-size:15px">${value}</td></tr>`,
            )
            .join("")}
        </table>
      </td></tr>
      <tr><td style="padding:20px 32px 8px;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:${BRAND.muted}">Message</td></tr>
      <tr><td style="padding:0 32px 28px;font-size:16px;line-height:1.6;white-space:pre-wrap">${escapeHtml(enquiry.message)}</td></tr>
      <tr><td style="padding:18px 32px;border-top:1px solid ${BRAND.line};font-size:13px;color:${BRAND.muted}">Reply to this email to respond to ${escapeHtml(enquiry.name)} directly.</td></tr>
    </table>
  </body>
</html>`;

  return { subject: buildEnquirySubject(enquiry), text, html };
}
