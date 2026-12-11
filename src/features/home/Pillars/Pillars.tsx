"use client";

import { clsx } from "clsx";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";

import { ArchImage } from "@/components/ui/ArchImage/ArchImage";
import { Check } from "@/components/ui/icons/icons";
import { SectionIntro } from "@/components/ui/SectionIntro/SectionIntro";
import { HOME_PILLARS, type Pillar } from "@/content/home";
import { formatIndex } from "@/utils/text";

/** How much each buried card shrinks per card stacked above it. */
const SCALE_STEP = 0.045;
/** Vertical offset between stacked cards, so their top edges stay visible. */
const STACK_OFFSET_REM = 1.75;

const TONE_CLASS: Record<Pillar["tone"], string> = {
  sand: "surface-light bg-beige-200",
  maroon: "surface-dark bg-maroon-700",
  stone: "surface-light bg-beige-300",
};

type CardProps = {
  pillar: Pillar;
  index: number;
  total: number;
  progress: MotionValue<number>;
};

function PillarCard({ pillar, index, total, progress }: CardProps) {
  const targetScale = 1 - (total - 1 - index) * SCALE_STEP;
  const scale = useTransform(progress, [index / total, 1], [1, targetScale]);

  return (
    <div
      className="sticky"
      style={{ top: `calc(var(--header-h) + 1.25rem + ${index * STACK_OFFSET_REM}rem)` }}
    >
      {/* From tablet width the text sets the card's height and the photo fills the rest of it, so no card holds empty space */}
      <motion.article
        style={{ scale }}
        className={clsx(
          "grid origin-top overflow-hidden rounded-[2rem] md:grid-cols-12",
          index > 0 && "shadow-[0_-30px_60px_-45px_rgb(40_14_23/0.45)]",
          TONE_CLASS[pillar.tone],
        )}
      >
        <div className="flex flex-col gap-10 p-7 sm:p-10 md:col-span-7 lg:col-span-8 lg:p-14">
          <p className="eyebrow text-(--muted) tabular-nums">
            {formatIndex(index + 1)} <span className="opacity-50">/ {formatIndex(total)}</span>
          </p>
          <div className="mt-auto">
            <h3 className="text-h3">
              <em>{pillar.verb}.</em>
            </h3>
            <p className="mt-4 max-w-[42ch] text-(--muted)">{pillar.body}</p>
            {/* One measure for every card's points, so they wrap alike and the stacked cards match in height */}
            <ul className="mt-8 flex max-w-[35rem] flex-wrap gap-2">
              {pillar.points.map((point) => (
                <li
                  key={point}
                  className="inline-flex items-center gap-2 rounded-full border border-(--line) px-4 py-2 text-sm font-medium"
                >
                  <Check className="size-3.5 text-(--em)" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="p-3 pt-0 sm:p-4 sm:pt-0 md:col-span-5 md:p-4 lg:col-span-4 lg:p-5">
          <ArchImage
            image={pillar.image}
            shape="round"
            sizes="(min-width: 1024px) 28vw, (min-width: 768px) 35vw, 100vw"
            className="aspect-[4/3] w-full md:aspect-auto md:h-full"
          />
        </div>
      </motion.article>
    </div>
  );
}

export function Pillars() {
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: stackRef, offset: ["start start", "end end"] });
  const total = HOME_PILLARS.items.length;

  return (
    <section className="surface-light bg-beige-100 pb-section">
      <div className="shell">
        <SectionIntro eyebrow={HOME_PILLARS.eyebrow} title={HOME_PILLARS.title} titleClassName="max-w-[16ch]" />
      </div>
      <div ref={stackRef} className="shell mt-stack flex flex-col gap-[12vh]">
        {HOME_PILLARS.items.map((pillar, index) => (
          <PillarCard key={pillar.verb} pillar={pillar} index={index} total={total} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  );
}
