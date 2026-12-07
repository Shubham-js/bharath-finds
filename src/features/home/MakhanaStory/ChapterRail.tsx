import { clsx } from "clsx";
import { motion, type MotionValue } from "motion/react";

import { HOME_STORY } from "@/content/home";
import { formatIndex } from "@/utils/text";

import { STORY_TEST_IDS } from "./constant";

const CHAPTERS = HOME_STORY.chapters;

type Props = {
  activeIndex: number;
  /** Journey progress from the first chapter to the last, 0…1. */
  progress: MotionValue<number>;
  onSelect: (index: number) => void;
};

/** Numbered stops for every chapter on a track that fills as the story is scrolled; each jumps to its chapter. */
export function ChapterRail({ activeIndex, progress, onSelect }: Props) {
  return (
    <nav aria-label={HOME_STORY.controlsLabel}>
      <ol className="relative flex items-center justify-between">
        <li aria-hidden className="absolute inset-x-4 top-1/2 h-px -translate-y-1/2 bg-beige-100/20">
          <motion.span style={{ scaleX: progress }} className="absolute inset-0 origin-left bg-brass" />
        </li>
        {CHAPTERS.map((chapter, index) => {
          const isActive = index === activeIndex;
          const isPassed = index < activeIndex;
          return (
            <li key={chapter.id} className="relative">
              <button
                type="button"
                onClick={() => onSelect(index)}
                aria-current={isActive ? "step" : undefined}
                aria-label={HOME_STORY.railItemLabel(index + 1, chapter.name)}
                data-test={STORY_TEST_IDS.chapterRailItem}
                className={clsx(
                  "grid size-8 place-items-center rounded-full border text-[0.66rem] font-semibold tracking-wide tabular-nums transition-[color,background-color,border-color,scale] duration-500 ease-out-expo focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brass",
                  isActive && "scale-110 border-brass bg-brass text-maroon-900",
                  isPassed && "border-brass/70 bg-maroon-900 text-brass",
                  !isActive && !isPassed && "border-beige-100/25 bg-maroon-900 text-beige-100/70 hover:border-brass hover:text-beige-100",
                )}
              >
                {formatIndex(index + 1)}
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
