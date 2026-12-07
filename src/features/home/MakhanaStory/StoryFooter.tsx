import type { MouseEvent } from "react";

import { ArrowUp } from "@/components/ui/icons/icons";
import { TransitionLink } from "@/components/ui/TransitionLink/TransitionLink";
import { HOME_STORY } from "@/content/home";

import { STORY_IDS, STORY_TEST_IDS } from "./constant";
import { getReachedMilestone } from "./helper";

const FINAL_MILESTONE = HOME_STORY.popMilestones[HOME_STORY.popMilestones.length - 1];

const PILL = "rounded-full border border-beige-100/15 bg-maroon-900/75 px-3.5 py-2 text-[0.72rem] font-semibold tracking-wide text-beige-100 backdrop-blur-md";

type Props = {
  /** Past the opening frame: the scroll cue gives way to the pop counter. */
  hasStarted: boolean;
  popCount: number;
  onSkip: (event: MouseEvent<HTMLAnchorElement>) => void;
};

/** A scroll cue on the opening frame: a makhana drops towards a chevron, over and over. */
function ScrollCue() {
  return (
    <p aria-hidden className={`${PILL} flex items-center gap-2`}>
      <svg viewBox="0 0 12 18" className="h-[18px] w-3 flex-none">
        <circle cx={6} cy={5} r={3} className="animate-scroll-cue fill-beige-50" />
        <path
          d="M2.5 12 L 6 15.5 L 9.5 12"
          fill="none"
          className="stroke-brass"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {HOME_STORY.scrollCue}
    </p>
  );
}

/** How many makhana the visitor has popped, with a playful milestone and, at the last one, an enquiry link. */
function PopCounter({ count }: { count: number }) {
  const milestone = getReachedMilestone(count, HOME_STORY.popMilestones);
  return (
    <div className="flex min-w-0 flex-wrap items-center gap-2">
      <p data-test={STORY_TEST_IDS.popCounter} aria-live="polite" className={PILL}>
        {count === 0 ? HOME_STORY.popHint : `${HOME_STORY.popCount(count)}${milestone ? ` · ${milestone.message}` : ""}`}
      </p>
      {milestone === FINAL_MILESTONE ? (
        <TransitionLink
          href={HOME_STORY.popCta.href}
          data-test={STORY_TEST_IDS.popCta}
          className="pointer-events-auto rounded-full bg-brass px-3.5 py-2 text-[0.72rem] font-semibold tracking-wide text-maroon-900 transition-colors hover:bg-beige-100"
        >
          {HOME_STORY.popCta.label} →
        </TransitionLink>
      ) : null}
    </div>
  );
}

/** The stage's bottom row: the scroll cue, then the pop counter, beside a "Skip the story" link. */
export function StoryFooter({ hasStarted, popCount, onSkip }: Props) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 flex noscript:hidden items-end justify-between gap-3 px-(--shell-pad) pb-4 story-wide:justify-end story-wide:pb-8 story-short:pb-4">
      {hasStarted ? <PopCounter count={popCount} /> : <ScrollCue />}
      <a
        href={`#${STORY_IDS.after}`}
        onClick={onSkip}
        data-test={STORY_TEST_IDS.skipLink}
        className={`${PILL} pointer-events-auto flex flex-none items-center gap-1.5 transition-colors hover:border-brass hover:text-brass focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass`}
      >
        <span aria-hidden className="min-[25rem]:hidden">
          {HOME_STORY.skipShort}
        </span>
        <span className="max-[25rem]:sr-only">{HOME_STORY.skip}</span>
        <ArrowUp className="size-3.5 rotate-180" />
      </a>
    </div>
  );
}
