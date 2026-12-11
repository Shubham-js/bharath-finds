import { clsx } from "clsx";

import { ButtonLink } from "@/components/ui/Button/Button";
import { Emphasis } from "@/components/ui/Emphasis/Emphasis";
import { LineReveal } from "@/components/ui/LineReveal/LineReveal";
import { HOME_HERO } from "@/content/home";
import { MakhanaStory } from "@/features/home/MakhanaStory/MakhanaStory";
import { lineRevealStyle, revealDelay } from "@/utils/style";

import { HERO_DELAYS, HERO_TEST_IDS } from "./constant";

/** The lead line; shown in the sky when the copy is stacked and below the waterline when it sits beside the story (not on short screens). */
function Lead({ className }: { className: string }) {
  return (
    <p className={clsx("load-fade max-w-[38ch] text-lead", className)} style={revealDelay(HERO_DELAYS.lead)}>
      {HOME_HERO.lead}
    </p>
  );
}

/**
 * The opening frame's copy, laid out around the story's waterline: the headline in the sky,
 * the actions (and on large screens the lead) in the water below.
 */
function HeroIntro() {
  return (
    <div data-test={HERO_TEST_IDS.root} className="absolute inset-0">
      <div className="pointer-events-auto absolute inset-x-(--shell-pad) top-[calc(var(--header-h)+1.25rem)] story-wide:top-auto story-wide:right-auto story-wide:bottom-[calc(100%-var(--story-horizon)+2.5rem)] story-wide:left-[max(var(--shell-pad),calc((100%-var(--shell-max))/2+var(--shell-pad)))] story-short:bottom-[calc(100%-var(--story-horizon)+1.25rem)]">
        <p className="eyebrow-lg load-fade flex items-center gap-3 text-(--muted) story-short:hidden" style={revealDelay(HERO_DELAYS.eyebrow)}>
          <span aria-hidden className="size-1.5 animate-pulse-dot rounded-full bg-terracotta text-terracotta" />
          {HOME_HERO.eyebrow}
        </p>
        <LineReveal
          lines={HOME_HERO.titleLines}
          delay={HERO_DELAYS.title}
          className="mt-5 text-display story-wide:mt-6 story-wide:text-[clamp(3rem,min(5.8vw,10svh),5.25rem)] story-short:mt-0 story-short:text-[clamp(1.875rem,9svh,2.5rem)]"
        >
          <span
            className="line-mask mt-4 text-[clamp(1.375rem,5.6vw,2rem)] leading-[1.1] tracking-[-0.02em] story-wide:mt-5 story-wide:text-[clamp(1.5rem,min(2.6vw,4.4svh),2.5rem)] story-short:mt-2 story-short:text-[clamp(1rem,4.6svh,1.3rem)]"
            style={lineRevealStyle(HOME_HERO.titleLines.length, HERO_DELAYS.title)}
          >
            <span>
              <span aria-hidden className="mr-4 inline-block h-px w-10 bg-maroon-500 align-middle story-wide:mr-5 story-wide:w-14 story-short:mr-3 story-short:w-8" />
              <Emphasis text={HOME_HERO.subtitle} />
            </span>
          </span>
        </LineReveal>
        <Lead className="mt-6 text-(--muted) story-wide:hidden" />
      </div>

      <div className="surface-dark pointer-events-auto absolute inset-x-(--shell-pad) top-[calc(var(--story-horizon)+1.5rem)] story-wide:right-auto story-wide:left-[max(var(--shell-pad),calc((100%-var(--shell-max))/2+var(--shell-pad)))] story-wide:top-[calc(var(--story-horizon)+2.25rem)] story-short:top-[calc(var(--story-horizon)+1rem)]">
        <Lead className="hidden text-(--muted) story-wide:block story-short:hidden" />
        <div className="load-fade flex flex-wrap gap-3 story-wide:mt-8 story-short:mt-0" style={revealDelay(HERO_DELAYS.actions)}>
          <ButtonLink href={HOME_HERO.primaryCta.href} variant="light">
            {HOME_HERO.primaryCta.label}
          </ButtonLink>
          <ButtonLink href={HOME_HERO.secondaryCta.href} variant="ghost">
            {HOME_HERO.secondaryCta.label}
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}

/** The home page's opening: the makhana story, with the brand headline over its first frame. */
export function Hero() {
  return <MakhanaStory intro={<HeroIntro />} />;
}
