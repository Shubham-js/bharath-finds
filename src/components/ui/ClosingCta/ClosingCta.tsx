import { LogoMark } from "@/components/brand/Logo/Logo";
import { ButtonLink } from "@/components/ui/Button/Button";
import { Emphasis } from "@/components/ui/Emphasis/Emphasis";
import { Eyebrow } from "@/components/ui/Eyebrow/Eyebrow";
import { Reveal } from "@/components/ui/Reveal/Reveal";
import { CLOSING_CTA, SITE } from "@/content/site";
import { mailtoHref } from "@/utils/url";

/** The invitation that ends most pages, just above the footer. */
export function ClosingCta() {
  return (
    // Straight after another maroon-800 section (on pages where a light section in between is hidden), it takes the
    // next shade down: on the same colour the two ran together and the logo arc below looked cut off mid-air.
    <section className="surface-dark relative isolate overflow-hidden bg-maroon-800 [.bg-maroon-800+&]:bg-maroon-900">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_80%_at_0%_100%,var(--color-maroon-600)_0%,transparent_65%)]"
      />
      <LogoMark
        accent="currentColor"
        className="pointer-events-none absolute top-1/2 -right-[12vw] -z-10 size-[min(70vw,56rem)] -translate-y-1/2 -rotate-6 text-beige-100/[0.045]"
      />

      <div className="shell grid gap-12 py-[clamp(6rem,13vw,11rem)] lg:grid-cols-12 lg:items-end">
        <Reveal className="lg:col-span-8">
          <Eyebrow>{CLOSING_CTA.eyebrow}</Eyebrow>
          <h2 className="mt-8 max-w-[13ch] font-serif text-display-xl">
            <Emphasis text={CLOSING_CTA.title} />
          </h2>
        </Reveal>

        <Reveal className="flex flex-col items-start gap-8 lg:col-span-4" delay={0.15}>
          <p className="text-lead text-(--muted)">{CLOSING_CTA.body}</p>
          <ButtonLink href={CLOSING_CTA.cta.href} variant="light">
            {CLOSING_CTA.cta.label}
          </ButtonLink>
          <p className="text-sm text-(--muted)">
            {CLOSING_CTA.emailLabel}{" "}
            <a href={mailtoHref(SITE.email)} className="link-u text-beige-100">
              {SITE.email}
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
