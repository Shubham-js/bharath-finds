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

      <div className="shell py-section">
        <Reveal>
          <Eyebrow>{CLOSING_CTA.eyebrow}</Eyebrow>
          <h2 className="mt-6 max-w-[20ch] text-h2">
            <Emphasis text={CLOSING_CTA.title} />
          </h2>
        </Reveal>

        <Reveal className="mt-6" delay={0.15}>
          <p className="max-w-[46ch] text-lead text-(--muted)">{CLOSING_CTA.body}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
            <ButtonLink href={CLOSING_CTA.cta.href} variant="light">
              {CLOSING_CTA.cta.label}
            </ButtonLink>
            <p className="text-sm text-(--muted)">
              {CLOSING_CTA.emailLabel}{" "}
              <a href={mailtoHref(SITE.email)} className="link-u text-beige-100">
                {SITE.email}
              </a>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
