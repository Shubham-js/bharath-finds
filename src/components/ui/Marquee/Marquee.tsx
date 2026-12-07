import { clsx } from "clsx";
import type { CSSProperties } from "react";

type Props = {
  phrases: readonly string[];
  /** Lets the ribbon serve as an in-page anchor target. */
  id?: string;
  className?: string;
};

/**
 * Each copy repeats the phrases this many times so one copy is wider than any screen (about 4,600px at the
 * largest type size). Keep it even, so the regular/italic alternation carries across the seam between copies.
 */
const REPEATS_PER_COPY = 6;
/** Seconds for one run of the phrases to pass by (about 60px a second at the largest size). This sets the speed. */
const SECONDS_PER_RUN = 12;

const TRACK_STYLE = { "--marquee-duration": `${REPEATS_PER_COPY * SECONDS_PER_RUN}s` } as CSSProperties;

/**
 * Endless ribbon of brand phrases, set apart by space alone. The track holds two identical copies and slides
 * by exactly one copy's width, so the loop is seamless. Screen readers get the phrases once.
 */
export function Marquee({ phrases, id, className }: Props) {
  const run = Array.from({ length: REPEATS_PER_COPY }, () => phrases).flat();

  return (
    <div id={id} className={clsx("relative overflow-hidden", className)}>
      <p className="sr-only">{phrases.join(". ")}</p>
      <div aria-hidden style={TRACK_STYLE} className="flex w-max animate-marquee motion-reduce:animate-none">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {run.map((phrase, index) => (
              <span
                key={`${copy}-${index}`}
                className={clsx(
                  // The gap between phrases is trailing padding on each one, so both copies measure the same.
                  "pe-[3em] font-serif text-[clamp(0.8125rem,1.35vw,1.375rem)] leading-none font-light whitespace-nowrap",
                  index % 2 === 1 && "italic",
                )}
              >
                {phrase}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
