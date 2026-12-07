import { clsx } from "clsx";
import type { ChangeEvent } from "react";

import type { EnquiryField } from "@/types/enquiry";

import { ENQUIRY_FORM_TEST_IDS } from "./constant";

type Props = {
  field: EnquiryField;
  label: string;
  placeholder: string;
  value: string;
  error?: string;
  onChange: (field: EnquiryField, value: string) => void;
  type?: "text" | "email";
  autoComplete?: string;
  required?: boolean;
  multiline?: boolean;
  maxLength?: number;
  list?: string;
  className?: string;
};

/** Underlined field with a floating label and an inline, announced error. */
export function FormField({
  field,
  label,
  placeholder,
  value,
  error,
  onChange,
  type = "text",
  autoComplete,
  required = false,
  multiline = false,
  maxLength,
  list,
  className,
}: Props) {
  const id = `enquiry-${field}`;
  const errorId = `${id}-error`;
  const shared = {
    id,
    name: field,
    value,
    placeholder,
    required,
    maxLength,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
    "data-test": ENQUIRY_FORM_TEST_IDS.input(field),
    className: "field-input",
    onChange: (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(field, event.target.value),
  };

  return (
    <div className={clsx("field", className)}>
      <div className="relative">
        {multiline ? (
          <textarea rows={5} {...shared} />
        ) : (
          <input type={type} autoComplete={autoComplete} list={list} {...shared} />
        )}
        <label htmlFor={id} className="field-label">
          {label}
        </label>
        <span aria-hidden className="field-bar" />
      </div>
      <p
        id={errorId}
        data-test={ENQUIRY_FORM_TEST_IDS.error(field)}
        className={clsx("mt-2 min-h-5 text-sm text-danger transition-opacity", error ? "opacity-100" : "opacity-0")}
      >
        {error}
      </p>
    </div>
  );
}
