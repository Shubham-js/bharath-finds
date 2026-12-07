import { ClosingCta } from "@/components/ui/ClosingCta/ClosingCta";
import { PageHero } from "@/components/ui/PageHero/PageHero";
import { PageTransition } from "@/components/ui/PageTransition/PageTransition";
import { ROUTES } from "@/constants/routes";
import { ABOUT_HERO } from "@/content/about";
// Hidden for now: see the note above <Gallery /> below.
// import { Gallery } from "@/features/about/Gallery/Gallery";
import { Principles } from "@/features/about/Principles/Principles";
import { SourceDiptych } from "@/features/about/SourceDiptych/SourceDiptych";
import { WhyWeExist } from "@/features/about/WhyWeExist/WhyWeExist";
import { buildPageMetadata } from "@/utils/metadata";

export const metadata = buildPageMetadata("about", ROUTES.about);

export default function AboutPage() {
  return (
    <PageTransition>
      <div>
        <PageHero eyebrow={ABOUT_HERO.eyebrow} titleLines={ABOUT_HERO.titleLines} lead={ABOUT_HERO.lead} />
        <SourceDiptych />
        <WhyWeExist />
        <Principles />
        {/*
          "03 · In practice" (From the field to the crate) is hidden for now. To bring it back, uncomment this
          and the import above.
          <Gallery />
        */}
        <ClosingCta />
      </div>
    </PageTransition>
  );
}
