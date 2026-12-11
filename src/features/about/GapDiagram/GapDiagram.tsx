"use client";

import { motion } from "motion/react";

import { EASE_IN_OUT_QUART, REVEAL_VIEWPORT } from "@/constants/motion";
import { ABOUT_WHY, type GapSide } from "@/content/about";

function Side({ side, align }: { side: GapSide; align: "start" | "end" }) {
  return (
    <div className={align === "end" ? "text-right" : undefined}>
      <p className="eyebrow text-(--muted) @max-[17rem]:text-[0.6875rem] @max-[17rem]:tracking-[0.1em]">{side.label}</p>
      <ul className="mt-4 space-y-1.5 text-sm font-medium hyphens-auto sm:text-lg @max-[17rem]:text-[0.8125rem]">
        {side.qualities.map((quality) => (
          <li key={quality}>{quality}</li>
        ))}
      </ul>
    </div>
  );
}

/** Producers on one side, buyers on the other, and the bridge drawn across the gap between them. */
export function GapDiagram() {
  return (
    <figure className="@container m-0 rounded-[1.75rem] border border-(--line) bg-beige-50 p-6 sm:p-10">
      <div className="relative">
        <svg viewBox="0 0 600 150" className="h-auto w-full overflow-visible" aria-hidden>
          <line x1="0" y1="140" x2="600" y2="140" className="stroke-(--line)" strokeWidth="1" />
          <motion.path
            d="M40 140 C 160 10, 440 10, 560 140"
            fill="none"
            className="stroke-maroon-700"
            strokeWidth="1.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 1.8, ease: EASE_IN_OUT_QUART }}
          />
          <circle cx="40" cy="140" r="5" className="fill-maroon-700" />
          <circle cx="560" cy="140" r="5" className="fill-maroon-700" />
          <motion.circle
            cx="300"
            cy="43"
            r="6"
            className="fill-terracotta"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ delay: 1.2, duration: 0.5 }}
          />
        </svg>
        <p className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1 font-semibold italic whitespace-nowrap text-maroon-700 sm:text-lg">
          {ABOUT_WHY.bridgeLabel}
        </p>
      </div>

      {/* Below 17rem across (phones under ~350px) the labels step down a size, so all three columns still fit */}
      <div className="mt-6 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-start gap-3 sm:gap-8 @max-[17rem]:gap-2">
        <Side side={ABOUT_WHY.producers} align="start" />
        <ul className="flex flex-col items-center gap-1.5 pt-7 text-xs font-semibold tracking-[0.18em] text-(--muted) uppercase sm:text-sm @max-[17rem]:text-[0.625rem] @max-[17rem]:tracking-[0.1em]">
          {ABOUT_WHY.gap.map((barrier) => (
            <li key={barrier} className="line-through decoration-terracotta decoration-2">
              {barrier}
            </li>
          ))}
        </ul>
        <Side side={ABOUT_WHY.buyers} align="end" />
      </div>
    </figure>
  );
}
