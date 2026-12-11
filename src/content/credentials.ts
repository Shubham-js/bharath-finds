export type CredentialIcon = "globe" | "leaf" | "seal" | "doc" | "shield" | "flask";

export type Credential = {
  abbr: string;
  fullName: string;
  description: string;
  icon: CredentialIcon;
  /** Licence or registration number. Leave empty until issued: the card then shows no reference line. */
  reference: string;
  group: "registration" | "consignment";
};

/**
 * The credential groups on show, in order. Each is a section on the Assurance page (and a count in its hero), and its
 * credentials are tiles in the home page's Assurance section. "consignment" ("With every consignment", titled
 * "Papers that travel") is hidden for now: uncomment it to bring it back on both pages.
 */
export const SHOWN_CREDENTIAL_GROUPS: ReadonlyArray<Credential["group"]> = [
  "registration",
  // "consignment",
];

export const CREDENTIALS: readonly Credential[] = [
  {
    abbr: "IEC",
    fullName: "Import Export Code, DGFT",
    description: "The licence that permits us to export from India. Every exporter must hold one.",
    icon: "globe",
    reference: "",
    group: "registration",
  },
  {
    abbr: "FSSAI",
    fullName: "Food Safety and Standards Authority of India",
    description:
      "Our food business licence, covering handling, storage and despatch of food products.",
    icon: "leaf",
    reference: "",
    group: "registration",
  },
  {
    abbr: "APEDA",
    fullName: "Agricultural and Processed Food Products Export Development Authority",
    description:
      "Registration for exporting agricultural and processed food, with the RCMC it carries.",
    icon: "seal",
    reference: "",
    group: "registration",
  },
  {
    abbr: "GST",
    fullName: "Goods and Services Tax registration",
    description:
      "Our tax registration, and the basis of the invoices and refunds on every shipment.",
    icon: "doc",
    reference: "",
    group: "registration",
  },
  {
    abbr: "Phytosanitary",
    fullName: "Plant Quarantine certificate, per shipment",
    description:
      "Issued for each consignment, confirming the goods meet your country's plant health rules.",
    icon: "shield",
    reference: "Issued per shipment",
    group: "consignment",
  },
  {
    abbr: "Lab reports",
    fullName: "Third-party testing, per lot",
    description:
      "Independent results for moisture, residue and contaminants, shared with the consignment.",
    icon: "flask",
    reference: "Issued per lot",
    group: "consignment",
  },
];
