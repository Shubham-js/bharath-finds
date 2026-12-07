import { describe, expect, it } from "vitest";

import type { Credential } from "@/content/credentials";

import { buildCredentialFacts } from "./helper";

const credential = (abbr: string, group: Credential["group"]): Credential => ({
  abbr,
  fullName: abbr,
  description: "",
  icon: "doc",
  reference: "",
  group,
});

const LABELS = { registration: "Registrations", consignment: "Per consignment" };
const CREDENTIALS = [credential("IEC", "registration"), credential("GST", "registration"), credential("Lab", "consignment")];

describe("buildCredentialFacts", () => {
  it("counts credentials per group, in the order given, zero-padded", () => {
    expect(buildCredentialFacts(CREDENTIALS, ["consignment", "registration"], LABELS)).toEqual([
      { label: "Per consignment", value: "01" },
      { label: "Registrations", value: "02" },
    ]);
  });

  it("leaves out the groups the page doesn't show", () => {
    expect(buildCredentialFacts(CREDENTIALS, ["registration"], LABELS)).toEqual([{ label: "Registrations", value: "02" }]);
  });

  it("reports zero for an empty group", () => {
    expect(buildCredentialFacts([], ["registration", "consignment"], { registration: "R", consignment: "C" })).toEqual([
      { label: "R", value: "00" },
      { label: "C", value: "00" },
    ]);
  });
});
