import { describe, expect, it } from "vitest";

import { ENQUIRE_TOPIC_MESSAGES } from "./constant";
import { EMPTY_ENQUIRY, getFirstInvalidField, getInitialValues, getVisibleErrors, withoutField } from "./helper";

describe("getInitialValues", () => {
  it("starts empty without query parameters", () => {
    expect(getInitialValues(null, null)).toEqual(EMPTY_ENQUIRY);
  });

  it("prefills the product and a known topic's message", () => {
    expect(getInitialValues(" Fox Nuts ", "documents")).toEqual({
      ...EMPTY_ENQUIRY,
      product: "Fox Nuts",
      message: ENQUIRE_TOPIC_MESSAGES.documents,
    });
  });

  it("ignores unknown topics", () => {
    expect(getInitialValues(null, "pricing").message).toBe("");
  });
});

describe("getVisibleErrors", () => {
  it("prefers client errors, then server errors for fields not yet edited", () => {
    expect(
      getVisibleErrors({
        client: { name: "client name" },
        server: { name: "server name", email: "server email", message: "server message" },
        edited: new Set(["message"]),
      }),
    ).toEqual({ name: "client name", email: "server email" });
  });
});

describe("getFirstInvalidField", () => {
  it("returns the first invalid field in display order", () => {
    expect(getFirstInvalidField({ message: "x", email: "y" })).toBe("email");
  });

  it("returns null when everything is valid", () => {
    expect(getFirstInvalidField({})).toBeNull();
  });
});

describe("withoutField", () => {
  it("removes one field's error", () => {
    expect(withoutField({ name: "a", email: "b" }, "name")).toEqual({ email: "b" });
  });

  it("returns the same object when the field had no error", () => {
    const errors = { email: "b" };
    expect(withoutField(errors, "name")).toBe(errors);
  });
});
