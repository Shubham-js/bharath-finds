"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";

import { LogoMark } from "@/components/brand/Logo/Logo";
import { ABOUT_DIPTYCH } from "@/content/about";
import { formatIndex } from "@/utils/text";

/** Parallax travel in px: the two panels drift in opposite directions as the reader scrolls past. */
const PARALLAX_PX = 24;

/** The source and the sorting table, side by side, joined by the mark: the bridge in one image. */
export function SourceDiptych() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const leftY = useTransform(scrollYProgress, [0, 1], [PARALLAX_PX, -PARALLAX_PX]);
  const rightY = useTransform(scrollYProgress, [0, 1], [-PARALLAX_PX, PARALLAX_PX]);

  return (
    <section className="surface-light bg-beige-100 pb-section">
      <div className="shell">
        {/* The pair stays side by side at every width, at most 41rem across (each photo about 20rem), aligned left with the text */}
        <div ref={ref} className="relative grid max-w-[41rem] grid-cols-2 gap-4 sm:gap-6">
          {ABOUT_DIPTYCH.map((image, index) => (
            <motion.figure key={image.caption} style={{ y: index === 0 ? leftY : rightY }} className="m-0">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-beige-300 sm:aspect-[5/6]">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 768px) 20rem, 45vw"
                  placeholder="blur"
                  className="object-cover"
                  style={{ objectPosition: index === 0 ? "62% 50%" : "38% 50%" }}
                />
              </div>
              <figcaption className="mt-3 flex items-baseline gap-3 text-sm text-(--muted)">
                <span className="eyebrow text-(--em)">{formatIndex(index + 1)}</span>
                {image.caption}
              </figcaption>
            </motion.figure>
          ))}

          <div
            aria-hidden
            className="absolute top-[42%] left-1/2 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-beige-100 text-maroon-700 shadow-[0_14px_34px_-14px_rgb(40_14_23/0.5)] ring-1 ring-(--line) ring-offset-4 ring-offset-beige-100 sm:size-14 lg:size-16"
          >
            <LogoMark className="size-5 sm:size-6 lg:size-7" />
          </div>
        </div>
      </div>
    </section>
  );
}
