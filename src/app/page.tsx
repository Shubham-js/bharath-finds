import { ClosingCta } from "@/components/ui/ClosingCta/ClosingCta";
import { Marquee } from "@/components/ui/Marquee/Marquee";
import { PageTransition } from "@/components/ui/PageTransition/PageTransition";
import { MARQUEE_PHRASES } from "@/content/site";
import { AssurancePreview } from "@/features/home/AssurancePreview/AssurancePreview";
import { FeaturedFind } from "@/features/home/FeaturedFind/FeaturedFind";
import { Hero } from "@/features/home/Hero/Hero";
// Hidden for now: see the note above <JourneyRail /> below.
// import { JourneyRail } from "@/features/home/JourneyRail/JourneyRail";
import { STORY_IDS } from "@/features/home/MakhanaStory/constant";
import { Manifesto } from "@/features/home/Manifesto/Manifesto";
import { Pillars } from "@/features/home/Pillars/Pillars";

export default function HomePage() {
  return (
    <PageTransition>
      <div>
        <Hero />
        <Marquee
          id={STORY_IDS.after}
          phrases={MARQUEE_PHRASES}
          className="surface-light border-b border-(--line) bg-beige-100 py-[clamp(0.3125rem,0.8vw,0.6875rem)]"
        />
        <Manifesto />
        <Pillars />
        <FeaturedFind />
        {/*
          "04 · From pond to port" (Every find has an origin) is hidden for now. To bring it back, uncomment this
          and the import above, and set AssurancePreview's section number back to 5.
          <JourneyRail />
        */}
        <AssurancePreview />
        <ClosingCta />
      </div>
    </PageTransition>
  );
}
