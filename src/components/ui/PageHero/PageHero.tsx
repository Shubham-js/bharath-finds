import { clsx } from "clsx";
import type { ReactNode } from "react";

import { LogoMark } from "@/components/brand/Logo/Logo";
import { LineReveal } from "@/components/ui/LineReveal/LineReveal";
import { revealDelay } from "@/utils/style";

type Props = {
  eyebrow: string;
  titleLines: readonly string[];
  lead: string;
  tone?: "light" | "dark";
  /** `compact` trims the scale and spacing for task pages, where the content below matters most. */
  size?: "default" | "compact";
  /** Left column under the rule, e.g. key facts */
  aside?: ReactNode;
  titleClassName?: string;
};

const LEAD_DELAY_MS = 520;

/** Opening section for inner pages: eyebrow, oversized title, then a ruled lead row. */
export function PageHero({ eyebrow, titleLines, lead, tone = "light", size = "default", aside, titleClassName }: Props) {
  const isDark = tone === "dark";
  const isCompact = size === "compact";

  return (
    <section className={clsx("relative isolate overflow-hidden", isDark ? "surface-dark bg-maroon-800" : "surface-light")}>
      {isDark ? (
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_60%_at_80%_20%,var(--color-maroon-600)_0%,transparent_70%)]"
        />
      ) : null}
      <LogoMark
        accent="currentColor"
        className={clsx(
          "pointer-events-none absolute -top-[6vw] -right-[10vw] -z-10 size-[min(56vw,46rem)] rotate-12",
          isDark ? "text-beige-100/[0.04]" : "text-maroon-700/[0.045]",
        )}
      />

      <div
        className={clsx(
          "shell",
          isCompact
            ? "pt-[calc(var(--header-h)+clamp(3rem,7vw,5rem))] pb-[clamp(2.5rem,5vw,4rem)]"
            : "pt-[calc(var(--header-h)+clamp(4rem,10vw,8rem))] pb-[clamp(3.5rem,7vw,6rem)]",
        )}
      >
        <p className="eyebrow load-fade flex items-center gap-3 text-(--muted)">
          <span aria-hidden className="size-1.5 rounded-full bg-(--em)" />
          {eyebrow}
        </p>

        <LineReveal
          lines={titleLines}
          delay={120}
          className={clsx("mt-8", isCompact ? "text-display-xl" : "text-display-2xl", titleClassName)}
        />

        <div
          className={clsx(
            "grid gap-10 border-t border-(--line) pt-8 lg:grid-cols-12",
            isCompact ? "mt-[clamp(2rem,4vw,3rem)]" : "mt-[clamp(3rem,6vw,5rem)]",
          )}
          style={revealDelay(LEAD_DELAY_MS)}
        >
          {aside ? <div className="load-fade lg:col-span-5">{aside}</div> : null}
          <p className="load-fade max-w-[44ch] text-lead text-(--muted) lg:col-span-6 lg:col-start-7">
            {lead}
          </p>
        </div>
      </div>
    </section>
  );
}
