import { clsx } from "clsx";
import type { ReactNode } from "react";

import { LogoMark } from "@/components/brand/Logo/Logo";
import { LineReveal } from "@/components/ui/LineReveal/LineReveal";
import { revealDelay } from "@/utils/style";

type Props = {
  eyebrow: string;
  titleLines: readonly string[];
  lead: string;
  /** `compact` trims the spacing for task pages, where the content below matters most. */
  size?: "default" | "compact";
  /** Set under a rule below the lead, e.g. key facts */
  aside?: ReactNode;
  titleClassName?: string;
};

const LEAD_DELAY_MS = 520;
const ASIDE_DELAY_MS = 640;

/** Opening section for inner pages: eyebrow, page title and lead, then any key facts under a rule, all aligned left. */
export function PageHero({ eyebrow, titleLines, lead, size = "default", aside, titleClassName }: Props) {
  const isCompact = size === "compact";

  return (
    <section className="surface-light relative isolate overflow-hidden">
      <LogoMark
        accent="currentColor"
        className="pointer-events-none absolute -top-[6vw] -right-[10vw] -z-10 size-[min(56vw,46rem)] rotate-12 text-maroon-700/[0.045]"
      />

      <div
        className={clsx(
          "shell",
          isCompact
            ? "pt-[calc(var(--header-h)+clamp(3rem,7vw,5rem))] pb-[clamp(2.5rem,5vw,4rem)]"
            : "pt-[calc(var(--header-h)+var(--spacing-section))] pb-section",
        )}
      >
        <p className="eyebrow-lg load-fade flex items-center gap-3 text-(--muted)">
          <span aria-hidden className="size-1.5 rounded-full bg-(--em)" />
          {eyebrow}
        </p>

        <LineReveal
          lines={titleLines}
          delay={120}
          className={clsx("mt-8 text-h1", titleClassName)}
        />

        <p className="load-fade mt-8 max-w-[44ch] text-lead text-(--muted)" style={revealDelay(LEAD_DELAY_MS)}>
          {lead}
        </p>

        {aside ? (
          <div
            className={clsx(
              "load-fade border-t border-(--line) pt-8",
              isCompact ? "mt-[clamp(2rem,4vw,3rem)]" : "mt-stack",
            )}
            style={revealDelay(ASIDE_DELAY_MS)}
          >
            {aside}
          </div>
        ) : null}
      </div>
    </section>
  );
}
