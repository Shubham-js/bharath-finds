"use client";

import { clsx } from "clsx";
import { motion, useScroll, useSpring } from "motion/react";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";

import { DESKTOP_MEDIA_QUERY, EASE_OUT_EXPO, REVEAL_VIEWPORT } from "@/constants/motion";
import type { JourneyStop } from "@/content/journey";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { formatIndex } from "@/utils/text";

import { PATH_SPRING, ROW_HEIGHT_REM, STOP_IMAGE_SIZE_PX } from "./constant";
import { buildWindingPath, getStopPoints, STOP_COLUMNS } from "./helper";

type Props = {
  stops: readonly JourneyStop[];
};

type Size = { width: number; height: number };

const STOP_IMAGE_RADIUS_PX = STOP_IMAGE_SIZE_PX / 2;

function StopContent({ stop, index, align }: { stop: JourneyStop; index: number; align: "left" | "right" }) {
  return (
    <div className={clsx("max-w-[19rem]", align === "right" && "lg:text-right")}>
      <span className="eyebrow text-brass tabular-nums">{formatIndex(index + 1)}</span>
      <h3 className="mt-2 font-serif text-display-sm">{stop.title}</h3>
      <p className="mt-2 text-(--muted)">{stop.description}</p>
    </div>
  );
}

function StopImage({ stop, className }: { stop: JourneyStop; className?: string }) {
  return (
    <div
      className={clsx(
        "relative flex-none overflow-hidden rounded-full bg-maroon-900 ring-1 ring-brass/40 ring-offset-[7px] ring-offset-maroon-800",
        className,
      )}
    >
      <Image src={stop.image.src} alt={stop.image.alt} fill sizes="11rem" placeholder="blur" className="object-cover" />
    </div>
  );
}

/**
 * The five stops along a winding gold path that draws itself as you scroll.
 * Desktop measures the area and lays the curve through each stop; small screens get a straight timeline.
 */
export function JourneyPath({ stops }: Props) {
  const isDesktop = useMediaQuery(DESKTOP_MEDIA_QUERY);
  const areaRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<Size>({ width: 0, height: 0 });

  useEffect(() => {
    const area = areaRef.current;
    if (!area) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ width, height });
    });
    observer.observe(area);
    return () => observer.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({ target: areaRef, offset: ["start 0.75", "end 0.55"] });
  const pathLength = useSpring(scrollYProgress, PATH_SPRING);

  const points = useMemo(() => getStopPoints(stops.length, size.width, size.height), [stops.length, size]);
  const path = useMemo(() => buildWindingPath(points, size.height), [points, size.height]);
  const showCurve = isDesktop && size.width > 0;

  return (
    <div
      ref={areaRef}
      className="relative lg:h-(--journey-height)"
      style={{ "--journey-height": `${stops.length * ROW_HEIGHT_REM}rem` } as CSSProperties}
    >
      {showCurve ? (
        <svg aria-hidden className="absolute inset-0 overflow-visible" width={size.width} height={size.height}>
          <path d={path} fill="none" className="stroke-beige-100/15" strokeWidth={1.5} strokeDasharray="2 8" strokeLinecap="round" />
          <motion.path
            d={path}
            fill="none"
            className="stroke-brass drop-shadow-[0_0_8px_rgb(212_174_118/0.55)]"
            strokeWidth={2}
            strokeLinecap="round"
            style={{ pathLength }}
          />
        </svg>
      ) : (
        <div aria-hidden className="absolute top-0 bottom-0 left-[2.75rem] w-px bg-beige-100/15 lg:hidden">
          <motion.div style={{ scaleY: pathLength }} className="h-full w-full origin-top bg-brass" />
        </div>
      )}

      <ol className="relative flex flex-col gap-14 lg:block">
        {stops.map((stop, index) => {
          const point = points[index];
          const isLeft = STOP_COLUMNS[index % STOP_COLUMNS.length] < 0.5;

          return (
            <motion.li
              key={stop.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REVEAL_VIEWPORT}
              transition={{ duration: 0.9, ease: EASE_OUT_EXPO }}
              className={clsx("flex items-center gap-6", showCurve && "absolute -translate-y-1/2", showCurve && (isLeft ? "flex-row" : "flex-row-reverse"))}
              style={
                showCurve && point
                  ? isLeft
                    ? { left: point.x - STOP_IMAGE_RADIUS_PX, top: point.y }
                    : { right: size.width - point.x - STOP_IMAGE_RADIUS_PX, top: point.y }
                  : undefined
              }
            >
              <StopImage stop={stop} className="size-[5.5rem] lg:size-44" />
              <StopContent stop={stop} index={index} align={showCurve && !isLeft ? "right" : "left"} />
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}
