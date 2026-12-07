import type { Credential } from "@/content/credentials";
import type { LabelledValue } from "@/types/content";
import { formatIndex } from "@/utils/text";

type Group = Credential["group"];

/** One fact per given group, in that order: its label and how many credentials it holds, e.g. "04". */
export function buildCredentialFacts(
  credentials: readonly Credential[],
  groups: readonly Group[],
  labels: Record<Group, string>,
): LabelledValue[] {
  return groups.map((group) => ({
    label: labels[group],
    value: formatIndex(credentials.filter((credential) => credential.group === group).length),
  }));
}
