"use client";

import { useSearchParams } from "next/navigation";

import { ENQUIRE_QUERY } from "@/constants/routes";

import { EnquiryForm } from "./EnquiryForm";
import { getInitialValues } from "./helper";

type Props = {
  productOptions: readonly string[];
};

/** Reads ?product= and ?topic= so links elsewhere on the site arrive with the form prefilled. */
export function EnquiryFormWithParams({ productOptions }: Props) {
  const searchParams = useSearchParams();
  const product = searchParams.get(ENQUIRE_QUERY.product);
  const topic = searchParams.get(ENQUIRE_QUERY.topic);

  return (
    <EnquiryForm
      key={`${product ?? ""}|${topic ?? ""}`}
      initialValues={getInitialValues(product, topic)}
      productOptions={productOptions}
    />
  );
}
