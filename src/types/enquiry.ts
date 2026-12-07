export type EnquiryField = "name" | "email" | "product" | "message";

export type EnquiryInput = Record<EnquiryField, string>;

export type EnquiryFieldErrors = Partial<Record<EnquiryField, string>>;

export type EnquiryValidationResult =
  | { ok: true; data: EnquiryInput }
  | { ok: false; fieldErrors: EnquiryFieldErrors };

export type EnquirySpamSignals = {
  /** Hidden field real visitors never fill in */
  honeypot: string;
  /** Epoch ms when the form was first rendered on the client, if known */
  startedAt: number | null;
};

export type EnquiryFormState =
  | { status: "idle" }
  | { status: "success" }
  | { status: "invalid"; fieldErrors: EnquiryFieldErrors }
  | { status: "error"; message: string };

export type EmailMessage = {
  to: string;
  from: string;
  replyTo: string;
  subject: string;
  text: string;
  html: string;
};
