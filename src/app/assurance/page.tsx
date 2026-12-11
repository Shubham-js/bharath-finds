import { FactList } from "@/components/ui/FactList/FactList";
import { PageHero } from "@/components/ui/PageHero/PageHero";
import { PageTransition } from "@/components/ui/PageTransition/PageTransition";
import { ROUTES } from "@/constants/routes";
import { CREDENTIALS, SHOWN_CREDENTIAL_GROUPS } from "@/content/credentials";
import { ASSURANCE_PAGE } from "@/content/pages";
// Hidden for now: see the note above <ClearanceSteps /> below.
// import { ClearanceSteps } from "@/features/assurance/ClearanceSteps/ClearanceSteps";
import { CredentialGroups } from "@/features/assurance/CredentialGroups/CredentialGroups";
import { DocumentsBand } from "@/features/assurance/DocumentsBand/DocumentsBand";
import { buildCredentialFacts } from "@/features/assurance/helper";
import { buildPageMetadata } from "@/utils/metadata";

export const metadata = buildPageMetadata("assurance", ROUTES.assurance);

const HERO_FACTS = buildCredentialFacts(CREDENTIALS, SHOWN_CREDENTIAL_GROUPS, {
  registration: ASSURANCE_PAGE.groups.registration.eyebrow,
  consignment: ASSURANCE_PAGE.groups.consignment.eyebrow,
});

export default function AssurancePage() {
  return (
    <PageTransition>
      <div>
        <PageHero
          eyebrow={ASSURANCE_PAGE.eyebrow}
          titleLines={ASSURANCE_PAGE.titleLines}
          lead={ASSURANCE_PAGE.lead}
          aside={<FactList items={HERO_FACTS} columns={2} className="max-w-md" />}
        />
        {/* "Papers that travel" is hidden too: see SHOWN_CREDENTIAL_GROUPS in content/credentials.ts. */}
        <CredentialGroups />
        {/*
          "How a consignment clears" (Checked before it leaves) is hidden for now. To bring it back, uncomment
          this and the import above.
          <ClearanceSteps />
        */}
        <DocumentsBand />
      </div>
    </PageTransition>
  );
}
