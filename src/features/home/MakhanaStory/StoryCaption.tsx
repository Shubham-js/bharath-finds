import { clsx } from "clsx";
import { AnimatePresence, motion, type MotionValue } from "motion/react";

import { Emphasis } from "@/components/ui/Emphasis/Emphasis";
import { EASE_OUT_EXPO } from "@/constants/motion";
import { HOME_STORY } from "@/content/home";

import { ChapterRail } from "./ChapterRail";
import { CAPTION_FADE, STORY_IDS, STORY_TEST_IDS } from "./constant";

const CHAPTERS = HOME_STORY.chapters;

type Props = {
  activeIndex: number;
  railProgress: MotionValue<number>;
  onSelectChapter: (index: number) => void;
  /** Hidden on the opening frame (revealed if a rail stop takes keyboard focus). */
  isHidden: boolean;
};

/** The story's caption card: the chapter rail above the current chapter's title and body, read out as it changes. */
export function StoryCaption({ activeIndex, railProgress, onSelectChapter, isHidden }: Props) {
  const chapter = CHAPTERS[activeIndex];
  return (
    <div
      className={clsx(
        "surface-dark pointer-events-auto absolute noscript:hidden inset-x-(--shell-pad) top-[calc(var(--header-h)+0.25rem)] rounded-2xl border border-beige-100/10 bg-maroon-900/80 p-4 shadow-[0_30px_60px_-30px_rgb(27_9_16/0.55)] backdrop-blur-md transition-[opacity,translate] duration-700 ease-out-expo sm:p-5 story-wide:top-auto story-wide:right-auto story-wide:bottom-8 story-wide:left-[max(var(--shell-pad),calc((100%-var(--shell-max))/2+var(--shell-pad)))] story-wide:w-[25rem] story-wide:p-6 story-short:bottom-4 story-short:w-[min(20rem,42vw)] story-short:p-4",
        isHidden && "pointer-events-none translate-y-3 opacity-0 focus-within:pointer-events-auto focus-within:translate-y-0 focus-within:opacity-100",
      )}
    >
      <ChapterRail activeIndex={activeIndex} progress={railProgress} onSelect={onSelectChapter} />
      <div
        id={STORY_IDS.caption}
        data-test={STORY_TEST_IDS.caption}
        aria-live="polite"
        aria-atomic
        className="mt-4 min-h-[7.25rem] sm:min-h-[7.5rem] story-wide:mt-5 story-wide:min-h-[8.75rem] story-short:mt-3 story-short:min-h-[6.25rem]"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={chapter.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: CAPTION_FADE, ease: EASE_OUT_EXPO }}
          >
            <p className="eyebrow text-brass">
              {HOME_STORY.chapterLabel(activeIndex + 1, CHAPTERS.length)} · {chapter.name}
            </p>
            <p className="mt-2 text-[1.25rem] leading-[1.15] font-medium tracking-[-0.01em] text-beige-50 story-wide:mt-2.5 story-wide:text-[1.5rem] story-short:mt-1.5 story-short:text-[1.125rem]">
              <Emphasis text={chapter.title} />
            </p>
            <p className="mt-1.5 text-[0.84rem] leading-relaxed text-(--muted) story-wide:mt-2 story-wide:text-[0.92rem] story-short:mt-1 story-short:text-[0.8rem]">{chapter.body}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
