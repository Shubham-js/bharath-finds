import { ENQUIRY_FORM_TEST_IDS } from "./constant";

const FIELD_ROWS = [
  { key: "name", span: "" },
  { key: "email", span: "" },
  { key: "product", span: "sm:col-span-2" },
] as const;

/** Mirrors the form's shape while the prefill (from the query string) resolves. */
export function EnquiryFormShimmer() {
  return (
    <div data-test={ENQUIRY_FORM_TEST_IDS.shimmer} aria-hidden className="grid animate-pulse gap-x-10 gap-y-10 sm:grid-cols-2">
      {FIELD_ROWS.map((row) => (
        <div key={row.key} className={row.span}>
          <div className="h-3 w-24 rounded-full bg-maroon-700/10" />
          <div className="mt-6 h-px bg-maroon-700/15" />
        </div>
      ))}
      <div className="sm:col-span-2">
        <div className="h-3 w-28 rounded-full bg-maroon-700/10" />
        <div className="mt-28 h-px bg-maroon-700/15" />
      </div>
      <div className="flex justify-end sm:col-span-2">
        <div className="h-14 w-48 rounded-full bg-maroon-700/15" />
      </div>
    </div>
  );
}
