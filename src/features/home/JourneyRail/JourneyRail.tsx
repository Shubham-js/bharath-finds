"use client";

import { clsx } from "clsx";
import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { ButtonLink } from "@/components/ui/Button/Button";
import { Emphasis } from "@/components/ui/Emphasis/Emphasis";
import { SectionIntro } from "@/components/ui/SectionIntro/SectionIntro";
import { DESKTOP_MEDIA_QUERY } from "@/constants/motion";
import { HOME_JOURNEY } from "@/content/home";
import { JOURNEY, type JourneyStop } from "@/content/journey";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { formatIndex } from "@/utils/text";

function StopCard({ stop, index }: { stop: JourneyStop; index: number }) {
  return (
    <article className="relative flex w-[min(76vw,19rem)] shrink-0 snap-start flex-col lg:w-[21rem]">
      <div className="flex items-center gap-4">
        <span className="font-serif text-5xl font-light text-maroon-500 tabular-nums">{formatIndex(index + 1)}</span>
        <span aria-hidden className="h-px flex-1 bg-(--line)" />
        <span aria-hidden className="size-2 rounded-full border border-maroon-500" />
      </div>
      <div className="relative mt-8 aspect-square w-[78%] overflow-hidden rounded-full bg-beige-300 ring-1 ring-(--line) ring-offset-8 ring-offset-beige-100">
        <Image src={stop.image.src} alt={stop.image.alt} fill sizes="16rem" placeholder="blur" className="object-cover" />
      </div>
      <h3 className="mt-8 font-serif text-display-sm">{stop.title}</h3>
      <p className="mt-3 max-w-[30ch] text-(--muted)">{stop.description}</p>
    </article>
  );
}

/**
 * The five stops of every find. On desktop the section pins and the rail travels sideways
 * as you scroll; on smaller screens it is a native swipeable row with snap points.
 */
export function JourneyRail() {
  const isDesktop = useMediaQuery(DESKTOP_MEDIA_QUERY);
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !isDesktop) return;
    const measure = () => setDistance(Math.max(0, track.scrollWidth - track.clientWidth));
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    return () => observer.disconnect();
  }, [isDesktop]);

  const isPinned = isDesktop && distance > 0;
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  return (
    <section
      ref={sectionRef}
      className="surface-light relative bg-beige-100"
      style={isPinned ? { height: `calc(100svh + ${distance}px)` } : undefined}
    >
      <div className={clsx(isPinned && "sticky top-0 flex h-svh flex-col justify-center overflow-hidden")}>
        <div className="shell flex flex-col gap-10 pt-[clamp(5rem,9vw,6rem)] pb-12 lg:flex-row lg:items-end lg:justify-between lg:pt-[calc(var(--header-h)+1rem)]">
          <SectionIntro
            index={4}
            eyebrow={HOME_JOURNEY.eyebrow}
            title={HOME_JOURNEY.title}
            body={HOME_JOURNEY.body}
            size="md"
            className="max-w-xl"
          />
          {isPinned ? (
            <div aria-hidden className="hidden w-56 lg:block">
              <div className="eyebrow flex justify-between text-(--muted)">
                <span>{formatIndex(1)}</span>
                <span>{formatIndex(JOURNEY.length)}</span>
              </div>
              <div className="mt-3 h-px bg-(--line)">
                <motion.div style={{ scaleX: scrollYProgress }} className="h-px origin-left bg-maroon-700" />
              </div>
            </div>
          ) : null}
        </div>

        <motion.div
          ref={trackRef}
          style={isPinned ? { x } : undefined}
          className={clsx(
            "shell-px flex gap-8 lg:gap-12",
            !isPinned && "no-scrollbar snap-x snap-mandatory scroll-px-[var(--shell-pad)] overflow-x-auto pb-16",
          )}
        >
          {JOURNEY.map((stop, index) => (
            <StopCard key={stop.title} stop={stop} index={index} />
          ))}

          <article className="surface-dark flex w-[min(76vw,19rem)] shrink-0 snap-start flex-col justify-between gap-10 rounded-[2rem] bg-maroon-700 p-8 lg:w-[22rem]">
            <p className="font-serif text-display-sm font-light">
              <Emphasis text={HOME_JOURNEY.ctaTitle} />
            </p>
            <ButtonLink href={HOME_JOURNEY.cta.href} variant="light" className="self-start">
              {HOME_JOURNEY.cta.label}
            </ButtonLink>
          </article>
        </motion.div>
      </div>
    </section>
  );
}
