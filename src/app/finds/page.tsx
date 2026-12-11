import { ClosingCta } from "@/components/ui/ClosingCta/ClosingCta";
import { FactList } from "@/components/ui/FactList/FactList";
import { PageHero } from "@/components/ui/PageHero/PageHero";
import { PageTransition } from "@/components/ui/PageTransition/PageTransition";
import { ROUTES } from "@/constants/routes";
import { FINDS } from "@/content/finds";
import { FINDS_PAGE } from "@/content/pages";
import { FindsCatalogue } from "@/features/finds/FindsCatalogue/FindsCatalogue";
import { buildPageMetadata } from "@/utils/metadata";

export const metadata = buildPageMetadata("finds", ROUTES.finds);

export default function FindsPage() {
  return (
    <PageTransition>
      <div>
        <PageHero
          eyebrow={FINDS_PAGE.eyebrow}
          titleLines={FINDS_PAGE.titleLines}
          lead={FINDS_PAGE.lead}
          aside={<FactList items={FINDS_PAGE.stats} className="max-w-2xl" />}
        />
        <section className="surface-light bg-beige-100">
          <div className="shell pb-section">
            <FindsCatalogue finds={FINDS} />
          </div>
        </section>
        <ClosingCta />
      </div>
    </PageTransition>
  );
}
