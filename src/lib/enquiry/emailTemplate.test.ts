import { describe, expect, it } from "vitest";

import { buildEnquiryEmail, buildEnquirySubject } from "./emailTemplate";

const ENQUIRY = {
  name: "Asha Rao",
  email: "asha@buyer.com",
  product: "Fox Nuts",
  message: "20 tonnes, large grade.\nTo Rotterdam in March.",
};

const RECEIVED_AT = new Date(Date.UTC(2026, 11, 3, 9, 30));

describe("buildEnquirySubject", () => {
  it("includes the product when given", () => {
    expect(buildEnquirySubject(ENQUIRY)).toBe("New enquiry from Asha Rao — Fox Nuts");
  });

  it("omits the product when empty", () => {
    expect(buildEnquirySubject({ ...ENQUIRY, product: "" })).toBe("New enquiry from Asha Rao");
  });
});

describe("buildEnquiryEmail", () => {
  it("builds a plain-text body with every field and the message", () => {
    const { text } = buildEnquiryEmail(ENQUIRY, { receivedAt: RECEIVED_AT });

    expect(text).toContain("Name: Asha Rao");
    expect(text).toContain("Email: asha@buyer.com");
    expect(text).toContain("Product: Fox Nuts");
    expect(text).toContain("Received: 3 December 2026 at 09:30 UTC");
    expect(text).toContain("To Rotterdam in March.");
  });

  it("falls back when no product was given", () => {
    const { text, html } = buildEnquiryEmail({ ...ENQUIRY, product: "" }, { receivedAt: RECEIVED_AT });
    expect(text).toContain("Product: Not specified");
    expect(html).toContain("Not specified");
  });

  it("escapes user input in the HTML version", () => {
    const { html } = buildEnquiryEmail(
      { ...ENQUIRY, name: "<script>alert(1)</script>", message: `"Hi" & <b>bye</b>` },
      { receivedAt: RECEIVED_AT },
    );

    expect(html).not.toContain("<script>");
    expect(html).toContain("&lt;script&gt;alert(1)&lt;/script&gt;");
    expect(html).toContain("&quot;Hi&quot; &amp; &lt;b&gt;bye&lt;/b&gt;");
  });
});
