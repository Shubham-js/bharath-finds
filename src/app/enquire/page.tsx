import { Suspense } from "react";

import { PageHero } from "@/components/ui/PageHero/PageHero";
import { PageTransition } from "@/components/ui/PageTransition/PageTransition";
import { ROUTES } from "@/constants/routes";
import { FINDS } from "@/content/finds";
import { ENQUIRE_PAGE } from "@/content/pages";
import { EnquiryFormShimmer } from "@/features/enquire/EnquiryForm/EnquiryFormShimmer";
import { EnquiryFormWithParams } from "@/features/enquire/EnquiryForm/EnquiryFormWithParams";
import { buildPageMetadata } from "@/utils/metadata";

export const metadata = buildPageMetadata("enquire", ROUTES.enquire);

const PRODUCT_OPTIONS = FINDS.map((find) => find.name);

export default function EnquirePage() {
  return (
    <PageTransition>
      <div>
        <PageHero
          size="compact"
          eyebrow={ENQUIRE_PAGE.eyebrow}
          titleLines={ENQUIRE_PAGE.titleLines}
          lead={ENQUIRE_PAGE.lead}
        />
        <section className="surface-light bg-beige-100">
          <div className="shell pb-[clamp(5rem,10vw,8rem)]">
            <div className="mx-auto max-w-3xl">
              <Suspense fallback={<EnquiryFormShimmer />}>
                <EnquiryFormWithParams productOptions={PRODUCT_OPTIONS} />
              </Suspense>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
