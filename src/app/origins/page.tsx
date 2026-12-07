import { ClosingCta } from "@/components/ui/ClosingCta/ClosingCta";
import { PageHero } from "@/components/ui/PageHero/PageHero";
import { PageTransition } from "@/components/ui/PageTransition/PageTransition";
import { SectionIntro } from "@/components/ui/SectionIntro/SectionIntro";
import { ROUTES } from "@/constants/routes";
// Hidden for now with "Current origin": see the note above <CurrentOrigin /> below.
// import { FINDS } from "@/content/finds";
import { JOURNEY } from "@/content/journey";
import { ORIGINS_PAGE } from "@/content/pages";
// import { CurrentOrigin } from "@/features/origins/CurrentOrigin/CurrentOrigin";
import { JourneyPath } from "@/features/origins/JourneyPath/JourneyPath";
import { Narrative } from "@/features/origins/Narrative/Narrative";
import { buildPageMetadata } from "@/utils/metadata";

export const metadata = buildPageMetadata("origins", ROUTES.origins);

export default function OriginsPage() {
  return (
    <PageTransition>
      <div>
        <PageHero
          tone="dark"
          eyebrow={ORIGINS_PAGE.eyebrow}
          titleLines={ORIGINS_PAGE.titleLines}
          lead={ORIGINS_PAGE.lead}
        />
        <Narrative />
        <section className="surface-dark bg-maroon-800">
          <div className="shell pb-[clamp(6rem,12vw,10rem)]">
            <SectionIntro
              eyebrow={ORIGINS_PAGE.journey.eyebrow}
              title={ORIGINS_PAGE.journey.title}
              size="md"
              className="mb-[clamp(3rem,7vw,5rem)] border-t border-(--line) pt-[clamp(4rem,8vw,6rem)]"
            />
            <JourneyPath stops={JOURNEY} />
          </div>
        </section>
        {/*
          "Current origin" (Fox Nuts, from Bihar) is hidden for now. To bring it back, uncomment this and the two
          imports above.
          <CurrentOrigin find={FINDS[0]} />
        */}
        <ClosingCta />
      </div>
    </PageTransition>
  );
}
