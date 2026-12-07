import { beforeEach, describe, expect, it, vi } from "vitest";

import { ENQUIRY_VALIDATION_COPY } from "@/lib/enquiry/constant";
import type { EnquiryFormState } from "@/types/enquiry";

import { ENQUIRE_TOPIC_MESSAGES } from "./constant";
import { enquiryFormPageObjects as po } from "./EnquiryForm.pageObjects";
import { EMPTY_ENQUIRY } from "./helper";

const mocks = vi.hoisted(() => ({
  submitEnquiry: vi.fn<(previous: EnquiryFormState, formData: FormData) => Promise<EnquiryFormState>>(),
  searchParams: new URLSearchParams(),
}));

vi.mock("@/features/enquire/actions", () => ({ submitEnquiry: mocks.submitEnquiry }));
vi.mock("next/navigation", () => ({ useSearchParams: () => mocks.searchParams }));

beforeEach(() => {
  mocks.submitEnquiry.mockReset();
  mocks.submitEnquiry.mockResolvedValue({ status: "success" });
  mocks.searchParams = new URLSearchParams();
});

describe("EnquiryForm", () => {
  it("starts with the values it is given", () => {
    po.renderForm({ ...EMPTY_ENQUIRY, product: "Fox Nuts" });

    expect(po.getValue("product")).toBe("Fox Nuts");
    expect(po.getValue("name")).toBe("");
  });

  it("prefills product and message from the query string", () => {
    mocks.searchParams = new URLSearchParams({ product: "Fox Nuts", topic: "documents" });
    po.renderFormFromQuery();

    expect(po.getValue("product")).toBe("Fox Nuts");
    expect(po.getValue("message")).toBe(ENQUIRE_TOPIC_MESSAGES.documents);
  });

  it("blocks an incomplete enquiry, explains why and focuses the first problem", async () => {
    po.renderForm();

    await po.submit();

    expect(mocks.submitEnquiry).not.toHaveBeenCalled();
    expect(po.getError("name")).toBe(ENQUIRY_VALIDATION_COPY.nameRequired);
    expect(po.getError("email")).toBe(ENQUIRY_VALIDATION_COPY.emailRequired);
    expect(po.isMarkedInvalid("name")).toBe(true);
    expect(po.hasFocus("name")).toBe(true);
  });

  it("clears a field's error as soon as it is edited", async () => {
    po.renderForm();
    await po.submit();

    await po.type("name", "Asha");

    expect(po.getError("name")).toBe("");
    expect(po.isMarkedInvalid("name")).toBe(false);
    expect(po.getError("email")).toBe(ENQUIRY_VALIDATION_COPY.emailRequired);
  });

  it("sends a valid enquiry and shows the confirmation", async () => {
    po.renderForm();
    await po.fillValidEnquiry();

    await po.submit();
    await po.waitForSuccess();

    const formData = mocks.submitEnquiry.mock.calls[0][1];
    expect(formData.get("name")).toBe("Asha Rao");
    expect(formData.get("email")).toBe("asha@buyer.com");
    expect(formData.get("website")).toBe("");
    expect(Number(formData.get("startedAt"))).toBeGreaterThan(0);
    expect(po.queryForm()).toBeNull();
  });

  it("offers a fresh, empty form after a successful send", async () => {
    po.renderForm();
    await po.fillValidEnquiry();
    await po.submit();
    await po.waitForSuccess();

    await po.sendAnother();

    expect(po.querySuccess()).toBeNull();
    expect(po.getValue("name")).toBe("");
  });

  it("shows field errors returned by the server until the field is edited", async () => {
    mocks.submitEnquiry.mockResolvedValue({ status: "invalid", fieldErrors: { email: "Server says no." } });
    po.renderForm();
    await po.fillValidEnquiry();

    await po.submit();
    await po.waitForError("email");
    expect(po.getError("email")).toBe("Server says no.");

    await po.type("email", "x");
    expect(po.getError("email")).toBe("");
  });

  it("explains a delivery problem and keeps what was typed", async () => {
    mocks.submitEnquiry.mockResolvedValue({ status: "error", message: "We couldn’t send your enquiry." });
    po.renderForm();
    await po.fillValidEnquiry();

    await po.submit();
    await po.waitForBanner();

    expect(po.queryBanner()).toHaveTextContent("We couldn’t send your enquiry.");
    expect(po.getValue("name")).toBe("Asha Rao");
  });

  it("counts the characters in the message", async () => {
    po.renderForm();

    await po.type("message", "Hello");

    expect(po.getCounterText()).toBe("5 / 5000");
  });
});
