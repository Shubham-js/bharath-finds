import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createElement } from "react";

import type { EnquiryField, EnquiryInput } from "@/types/enquiry";

import { ENQUIRY_FORM_TEST_IDS } from "./constant";
import { EnquiryForm } from "./EnquiryForm";
import { EnquiryFormWithParams } from "./EnquiryFormWithParams";

const PRODUCT_OPTIONS = ["Fox Nuts"];

const getInput = (field: EnquiryField) =>
  screen.getByTestId(ENQUIRY_FORM_TEST_IDS.input(field)) as HTMLInputElement | HTMLTextAreaElement;

export const enquiryFormPageObjects = {
  // --- setup ---
  renderForm: (initialValues?: EnquiryInput) =>
    render(createElement(EnquiryForm, { initialValues, productOptions: PRODUCT_OPTIONS })),
  renderFormFromQuery: () => render(createElement(EnquiryFormWithParams, { productOptions: PRODUCT_OPTIONS })),

  // --- lookups ---
  getValue: (field: EnquiryField) => getInput(field).value,
  getError: (field: EnquiryField) => screen.getByTestId(ENQUIRY_FORM_TEST_IDS.error(field)).textContent,
  isMarkedInvalid: (field: EnquiryField) => getInput(field).getAttribute("aria-invalid") === "true",
  hasFocus: (field: EnquiryField) => document.activeElement === getInput(field),
  getCounterText: () => screen.getByTestId(ENQUIRY_FORM_TEST_IDS.counter).textContent,
  getSubmitButton: () => screen.getByTestId(ENQUIRY_FORM_TEST_IDS.submit),
  queryBanner: () => screen.queryByTestId(ENQUIRY_FORM_TEST_IDS.banner),
  querySuccess: () => screen.queryByTestId(ENQUIRY_FORM_TEST_IDS.success),
  queryForm: () => screen.queryByTestId(ENQUIRY_FORM_TEST_IDS.form),

  // --- actions ---
  type: async (field: EnquiryField, text: string) => {
    await userEvent.type(getInput(field), text);
  },
  clear: async (field: EnquiryField) => {
    await userEvent.clear(getInput(field));
  },
  fillValidEnquiry: async () => {
    await userEvent.type(getInput("name"), "Asha Rao");
    await userEvent.type(getInput("email"), "asha@buyer.com");
    await userEvent.type(getInput("product"), "Fox Nuts");
    await userEvent.type(getInput("message"), "20 tonnes, large grade, to Rotterdam.");
  },
  submit: async () => {
    await userEvent.click(screen.getByTestId(ENQUIRY_FORM_TEST_IDS.submit));
  },
  sendAnother: async () => {
    await userEvent.click(screen.getByTestId(ENQUIRY_FORM_TEST_IDS.reset));
  },
  waitForSuccess: () => waitFor(() => screen.getByTestId(ENQUIRY_FORM_TEST_IDS.success)),
  waitForBanner: () => waitFor(() => screen.getByTestId(ENQUIRY_FORM_TEST_IDS.banner)),
  waitForError: (field: EnquiryField) =>
    waitFor(() => {
      if (!screen.getByTestId(ENQUIRY_FORM_TEST_IDS.error(field)).textContent) {
        throw new Error(`No error shown for ${field}`);
      }
    }),
};
