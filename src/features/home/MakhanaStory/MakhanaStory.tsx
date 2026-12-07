"use client";

import { clsx } from "clsx";
import {
  motion,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
} from "react";

import { HOME_STORY } from "@/content/home";
import { useElementSize } from "@/hooks/useElementSize";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { usePageVisible } from "@/hooks/usePageVisible";

import {
  CAMERA_SPRING,
  CHAPTER_FOCUS,
  CHAPTER_TRAVEL,
  INTRO_EXIT,
  POP,
  STORY_IDS,
  STORY_SCROLL,
  STORY_TEST_IDS,
  STORY_WIDE_QUERY,
} from "./constant";
import {
  buildCameraStops,
  getActiveChapter,
  getCameraAtProgress,
  getChapterScrollTop,
  getHorizonCss,
  getIntroExit,
  getStageView,
  getStoryHeight,
  type Point,
} from "./helper";
import { StoryCaption } from "./StoryCaption";
import { StoryFooter } from "./StoryFooter";
import { StoryStage, type UserPop } from "./StoryStage";

const CHAPTER_COUNT = HOME_STORY.chapters.length;

/** The rail fills one even step per chapter, however far apart the chapters sit in the world. */
const FOCUS_STOPS = [...CHAPTER_FOCUS];
const RAIL_STOPS = FOCUS_STOPS.map((_, index) => index / (CHAPTER_COUNT - 1));

/** Exposes the waterline to the overlay copy as `--story-horizon`, independent of measuring. */
const STAGE_STYLE = { "--story-horizon": getHorizonCss() } as CSSProperties;

type Props = {
  /** Copy for the opening frame; laid out against `--story-horizon` and faded out as the story begins. */
  intro: ReactNode;
};

/**
 * The home page's opening: a tall section whose pinned, full-bleed stage plays the illustrated
 * story of one makhana, pond to the buyer's door, as the visitor scrolls. The camera holds on each chapter
 * while its caption is read; visitors can jump between chapters, skip ahead, or tap to pop.
 */
export function MakhanaStory({ intro }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const [pops, setPops] = useState<UserPop[]>([]);
  const [popCount, setPopCount] = useState(0);
  const nextPopId = useRef(0);
  const popTimers = useRef(new Set<number>());

  const shouldReduceMotion = Boolean(useReducedMotion());
  const isInView = useInView(sectionRef);
  const isPageVisible = usePageVisible();
  const isAmbientPaused = !isInView || !isPageVisible || shouldReduceMotion;

  // Frame the world for the stage's shape and the copy's layout, and pace the camera through it.
  const size = useElementSize(stageRef);
  const isWide = useMediaQuery(STORY_WIDE_QUERY);
  const isFramed = size.width > 0;
  const view = useMemo(() => getStageView(size, isWide), [size, isWide]);
  const stops = useMemo(
    () => buildCameraStops(view.introCamera, CHAPTER_FOCUS, STORY_SCROLL, CHAPTER_TRAVEL),
    [view.introCamera],
  );

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const target = useTransform(scrollYProgress, (progress) => getCameraAtProgress(progress, stops));
  const smoothed = useSpring(target, CAMERA_SPRING);
  const camera = shouldReduceMotion ? target : smoothed;

  // A new framing (first measure, resize) snaps the camera rather than gliding across the world.
  useEffect(() => {
    smoothed.jump(target.get());
  }, [smoothed, target, stops]);

  const introExit = useTransform(camera, (value) => getIntroExit(value, view.introCamera));
  const introOpacity = useTransform(introExit, [0, 1], [1, 0]);
  const introY = useTransform(introExit, [0, 1], [0, INTRO_EXIT.lift]);
  const introVisibility = useTransform(introExit, (exit) => (exit >= 1 ? "hidden" : "visible"));
  const railProgress = useTransform(camera, FOCUS_STOPS, RAIL_STOPS);

  useMotionValueEvent(camera, "change", (value) => {
    setActiveIndex(getActiveChapter(value, CHAPTER_FOCUS));
    setHasStarted(getIntroExit(value, view.introCamera) >= INTRO_EXIT.handover);
  });

  const scrollToChapter = (index: number) => {
    const section = sectionRef.current;
    if (!section) return;
    const rect = section.getBoundingClientRect();
    const top = getChapterScrollTop(index, stops, { top: rect.top + window.scrollY, height: rect.height }, window.innerHeight);
    window.scrollTo({ top, behavior: shouldReduceMotion ? "auto" : "smooth" });
  };

  const skipStory = (event: MouseEvent<HTMLAnchorElement>) => {
    const next = document.getElementById(STORY_IDS.after);
    if (!next) return;
    event.preventDefault();
    window.scrollTo({ top: next.getBoundingClientRect().top + window.scrollY, behavior: shouldReduceMotion ? "auto" : "smooth" });
  };

  const handlePop = useCallback((point: Point) => {
    const id = nextPopId.current++;
    setPops((current) => [...current.slice(-(POP.maxActive - 1)), { ...point, id }]);
    setPopCount((count) => count + 1);
    const timer = window.setTimeout(() => {
      popTimers.current.delete(timer);
      setPops((current) => current.filter((pop) => pop.id !== id));
    }, POP.lifetimeMs);
    popTimers.current.add(timer);
  }, []);

  // Cancel any pending pop clean-ups if the story unmounts (e.g. navigating away mid-pop).
  useEffect(() => {
    const timers = popTimers.current;
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, []);

  return (
    <section
      ref={sectionRef}
      data-test={STORY_TEST_IDS.root}
      aria-label={HOME_STORY.label}
      style={{ height: getStoryHeight(stops.length) }}
      // Without JavaScript nothing can play: the section shrinks to its opening frame, shown as first rendered.
      className="surface-light relative bg-beige-100 noscript:h-svh!"
    >
      <div ref={stageRef} style={STAGE_STYLE} className="sticky top-0 h-svh overflow-hidden">
        <div
          className={clsx("absolute inset-0 transition-opacity duration-700 noscript:opacity-100", isFramed ? "opacity-100" : "opacity-0")}
        >
          <StoryStage camera={camera} viewBox={view.viewBox} pops={pops} onPop={handlePop} isPaused={isAmbientPaused} />
        </div>

        <motion.div
          data-test={STORY_TEST_IDS.intro}
          style={{ opacity: introOpacity, y: introY, visibility: introVisibility }}
          className="pointer-events-none absolute inset-0"
        >
          {intro}
        </motion.div>

        <StoryCaption
          activeIndex={activeIndex}
          railProgress={railProgress}
          onSelectChapter={scrollToChapter}
          isHidden={!hasStarted}
        />
        <StoryFooter hasStarted={hasStarted} popCount={popCount} onSkip={skipStory} />
      </div>
    </section>
  );
}
