import type { CSSProperties } from "react";

/** Inline style that delays a CSS load-time reveal (`.load-fade`, `.line-mask`). */
export function revealDelay(ms: number): CSSProperties {
  return { "--reveal-delay": `${ms}ms` } as CSSProperties;
}

/** Inline style for one line of a `.line-mask` heading. */
export function lineRevealStyle(index: number, delayMs: number): CSSProperties {
  return { "--line-index": index, "--reveal-delay": `${delayMs}ms` } as CSSProperties;
}
