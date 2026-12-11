import type { Metadata } from "next";

import { LogoMark } from "@/components/brand/Logo/Logo";
import { ButtonLink } from "@/components/ui/Button/Button";
import { Emphasis } from "@/components/ui/Emphasis/Emphasis";
import { NOT_FOUND_PAGE } from "@/content/pages";
import { stripEmphasis } from "@/utils/text";

export const metadata: Metadata = {
  title: stripEmphasis(NOT_FOUND_PAGE.title),
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="surface-light relative isolate flex min-h-svh items-center overflow-hidden bg-beige-100">
      <LogoMark
        accent="currentColor"
        className="pointer-events-none absolute top-1/2 -right-[10vw] -z-10 size-[min(90vw,44rem)] -translate-y-1/2 rotate-12 text-maroon-700/[0.05]"
      />
      <div className="shell py-[calc(var(--header-h)+4rem)]">
        <p className="eyebrow-lg load-fade text-(--muted)">{NOT_FOUND_PAGE.eyebrow}</p>
        <h1 className="load-fade mt-8 max-w-[16ch] text-h1">
          <Emphasis text={NOT_FOUND_PAGE.title} />
        </h1>
        <p className="load-fade mt-8 max-w-[44ch] text-lead text-(--muted)">{NOT_FOUND_PAGE.body}</p>
        <div className="load-fade mt-12 flex flex-wrap gap-3">
          <ButtonLink href={NOT_FOUND_PAGE.primaryCta.href}>{NOT_FOUND_PAGE.primaryCta.label}</ButtonLink>
          <ButtonLink href={NOT_FOUND_PAGE.secondaryCta.href} variant="ghost">
            {NOT_FOUND_PAGE.secondaryCta.label}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
