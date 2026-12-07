"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";

import { LogoMark } from "@/components/brand/Logo/Logo";
import { ABOUT_DIPTYCH } from "@/content/about";
import { formatIndex } from "@/utils/text";

/** Parallax travel in px: the two panels drift in opposite directions as the reader scrolls past. */
const PARALLAX_PX = 48;

/** The source and the sorting table, side by side, joined by the mark: the bridge in one image. */
export function SourceDiptych() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const leftY = useTransform(scrollYProgress, [0, 1], [PARALLAX_PX, -PARALLAX_PX]);
  const rightY = useTransform(scrollYProgress, [0, 1], [-PARALLAX_PX, PARALLAX_PX]);

  return (
    <section className="surface-light bg-beige-100 pb-[clamp(5rem,10vw,8rem)]">
      <div ref={ref} className="shell relative grid gap-4 sm:grid-cols-2 sm:gap-6">
        {ABOUT_DIPTYCH.map((image, index) => (
          <motion.figure key={image.caption} style={{ y: index === 0 ? leftY : rightY }} className="m-0">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-beige-300 sm:aspect-[5/6]">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 640px) 50vw, 100vw"
                placeholder="blur"
                className="object-cover"
                style={{ objectPosition: index === 0 ? "62% 50%" : "38% 50%" }}
              />
            </div>
            <figcaption className="mt-4 flex items-baseline gap-3 text-sm text-(--muted)">
              <span className="eyebrow text-(--em)">{formatIndex(index + 1)}</span>
              {image.caption}
            </figcaption>
          </motion.figure>
        ))}

        <div
          aria-hidden
          className="absolute top-[42%] left-1/2 hidden size-24 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-beige-100 text-maroon-700 shadow-[0_20px_50px_-20px_rgb(40_14_23/0.5)] ring-1 ring-(--line) ring-offset-[6px] ring-offset-beige-100 sm:grid lg:size-28"
        >
          <LogoMark className="size-10 lg:size-12" />
        </div>
      </div>
    </section>
  );
}
