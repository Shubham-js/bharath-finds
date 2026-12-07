"use client";

import { useActionState, useEffect, useRef, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/Button/Button";
import { Emphasis } from "@/components/ui/Emphasis/Emphasis";
import { Check } from "@/components/ui/icons/icons";
import { submitEnquiry } from "@/features/enquire/actions";
import { ENQUIRY_FIELDS, ENQUIRY_LIMITS, INITIAL_ENQUIRY_STATE } from "@/lib/enquiry/constant";
import { readEnquiryFormData, validateEnquiry } from "@/lib/enquiry/validation";
import type { EnquiryField, EnquiryFieldErrors, EnquiryInput } from "@/types/enquiry";
import { mailtoHref } from "@/utils/url";

import { ENQUIRY_FORM_COPY as COPY, ENQUIRY_FORM_TEST_IDS as TEST_IDS, FALLBACK_EMAIL, OTHER_PRODUCT_OPTION } from "./constant";
import { FormField } from "./FormField";
import { EMPTY_ENQUIRY, getFirstInvalidField, getVisibleErrors, withoutField } from "./helper";

type Props = {
  initialValues?: EnquiryInput;
  productOptions: readonly string[];
};

const PRODUCT_LIST_ID = "enquiry-products";
const NO_ERRORS: EnquiryFieldErrors = {};

function SuccessPanel({ onReset }: { onReset: () => void }) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <div data-test={TEST_IDS.success} role="status" className="flex flex-col items-start gap-6 py-6">
      <span className="grid size-14 place-items-center rounded-full bg-maroon-700 text-beige-100">
        <Check className="size-6" />
      </span>
      <h2 ref={headingRef} tabIndex={-1} className="font-serif text-display-md outline-none">
        <Emphasis text={COPY.successTitle} />
      </h2>
      <p className="max-w-[44ch] text-lead text-(--muted)">{COPY.successBody}</p>
      <Button type="button" variant="ghost" onClick={onReset} data-test={TEST_IDS.reset}>
        {COPY.sendAnother}
      </Button>
    </div>
  );
}

function EnquiryFormBody({ initialValues = EMPTY_ENQUIRY, productOptions, onReset }: Props & { onReset: () => void }) {
  const [state, formAction, isPending] = useActionState(submitEnquiry, INITIAL_ENQUIRY_STATE);
  const [values, setValues] = useState<EnquiryInput>(initialValues);
  const [clientErrors, setClientErrors] = useState<EnquiryFieldErrors>(NO_ERRORS);
  const [edited, setEdited] = useState<ReadonlySet<EnquiryField>>(() => new Set());
  const startedAtRef = useRef<HTMLInputElement>(null);

  // Stamp when the form became interactive; the server uses it to spot instant bot submissions.
  useEffect(() => {
    if (startedAtRef.current) startedAtRef.current.value = String(Date.now());
  }, []);

  if (state.status === "success") return <SuccessPanel onReset={onReset} />;

  const serverErrors = state.status === "invalid" ? state.fieldErrors : NO_ERRORS;
  const errors = getVisibleErrors({ client: clientErrors, server: serverErrors, edited });

  const updateField = (field: EnquiryField, value: string) => {
    setValues((previous) => ({ ...previous, [field]: value }));
    setClientErrors((previous) => withoutField(previous, field));
    setEdited((previous) => (previous.has(field) ? previous : new Set(previous).add(field)));
  };

  const validateBeforeSubmit = (event: FormEvent<HTMLFormElement>) => {
    const result = validateEnquiry(readEnquiryFormData(new FormData(event.currentTarget)));
    if (result.ok) {
      setClientErrors(NO_ERRORS);
      setEdited(new Set());
      return;
    }
    event.preventDefault();
    setClientErrors(result.fieldErrors);
    const firstInvalid = getFirstInvalidField(result.fieldErrors);
    const element = firstInvalid ? event.currentTarget.elements.namedItem(firstInvalid) : null;
    if (element instanceof HTMLElement) element.focus();
  };

  return (
    <form
      action={formAction}
      onSubmit={validateBeforeSubmit}
      noValidate
      data-test={TEST_IDS.form}
      className="grid gap-x-10 gap-y-4 sm:grid-cols-2"
    >
      <FormField
        field="name"
        label={COPY.labels.name}
        placeholder={COPY.placeholders.name}
        value={values.name}
        error={errors.name}
        onChange={updateField}
        autoComplete="name"
        maxLength={ENQUIRY_LIMITS.nameMax}
        required
      />
      <FormField
        field="email"
        type="email"
        label={COPY.labels.email}
        placeholder={COPY.placeholders.email}
        value={values.email}
        error={errors.email}
        onChange={updateField}
        autoComplete="email"
        maxLength={ENQUIRY_LIMITS.emailMax}
        required
      />
      <FormField
        field="product"
        label={COPY.labels.product}
        placeholder={COPY.placeholders.product}
        value={values.product}
        error={errors.product}
        onChange={updateField}
        list={PRODUCT_LIST_ID}
        maxLength={ENQUIRY_LIMITS.productMax}
        className="sm:col-span-2"
      />
      <datalist id={PRODUCT_LIST_ID}>
        {[...productOptions, OTHER_PRODUCT_OPTION].map((option) => (
          <option key={option} value={option} />
        ))}
      </datalist>
      <div className="relative sm:col-span-2">
        <FormField
          field="message"
          multiline
          label={COPY.labels.message}
          placeholder={COPY.placeholders.message}
          value={values.message}
          error={errors.message}
          onChange={updateField}
          maxLength={ENQUIRY_LIMITS.messageMax}
          required
        />
        <p
          aria-hidden
          data-test={TEST_IDS.counter}
          className="absolute right-0 bottom-0 text-xs text-(--muted) tabular-nums"
        >
          {values.message.length} / {ENQUIRY_LIMITS.messageMax}
        </p>
      </div>

      {/* Spam traps: a field people never see, and the time the form appeared. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="enquiry-website">{COPY.honeypotLabel}</label>
        <input id="enquiry-website" name={ENQUIRY_FIELDS.honeypot} type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
      {/* Deliberately unmanaged by React (no value prop), so re-renders never reset the stamp. */}
      <input ref={startedAtRef} type="hidden" name={ENQUIRY_FIELDS.startedAt} />

      {state.status === "error" ? (
        <div
          role="alert"
          data-test={TEST_IDS.banner}
          className="rounded-2xl border border-danger/25 bg-danger/[0.06] px-5 py-4 text-sm text-danger sm:col-span-2"
        >
          {state.message}{" "}
          <a href={mailtoHref(FALLBACK_EMAIL)} className="link-u font-semibold">
            {COPY.emailFallback}
          </a>
        </div>
      ) : null}

      <div className="mt-4 flex flex-col gap-5 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[36ch] text-sm text-(--muted)">{COPY.privacy}</p>
        <Button type="submit" disabled={isPending} aria-busy={isPending} data-test={TEST_IDS.submit} className="self-start disabled:cursor-progress disabled:opacity-80 sm:self-auto">
          {isPending ? COPY.submitting : COPY.submit}
        </Button>
      </div>
    </form>
  );
}

/** The enquiry form. "Send another" remounts the body so the action state starts fresh. */
export function EnquiryForm(props: Props) {
  const [attempt, setAttempt] = useState(0);
  return <EnquiryFormBody key={attempt} {...props} onReset={() => setAttempt((count) => count + 1)} />;
}
