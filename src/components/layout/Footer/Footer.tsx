import { Logo } from "@/components/brand/Logo/Logo";
import { Emphasis } from "@/components/ui/Emphasis/Emphasis";
import { TransitionLink } from "@/components/ui/TransitionLink/TransitionLink";
import { ROUTES } from "@/constants/routes";
import { ENQUIRE_NAV, FOOTER, PRIMARY_NAV, SITE } from "@/content/site";
import { mailtoHref } from "@/utils/url";

import { BackToTop } from "./BackToTop";
import { FOOTER_TEST_IDS } from "./constant";
import { CopyrightYear } from "./CopyrightYear";

const FOOTER_LINKS = [...PRIMARY_NAV, ENQUIRE_NAV];

export function Footer() {
  return (
    <footer id="site-footer" data-test={FOOTER_TEST_IDS.root} className="surface-dark relative overflow-hidden bg-maroon-950">
      <div className="shell pt-[clamp(4.5rem,8vw,7rem)] pb-10">
        <div className="grid gap-14 border-b border-(--line) pb-16 md:grid-cols-12">
          <div className="md:col-span-6 lg:col-span-5">
            <TransitionLink href={ROUTES.home} aria-label={`${SITE.name} — home`} className="inline-block">
              <Logo size="lg" />
            </TransitionLink>
            <p className="mt-8 max-w-[22ch] font-serif text-display-sm font-light">
              <Emphasis text={FOOTER.statement} />
            </p>
          </div>

          <nav aria-label="Footer" className="md:col-span-3 lg:col-start-7">
            <p className="eyebrow text-(--muted)">{FOOTER.navHeading}</p>
            <ul className="mt-6 space-y-3">
              {FOOTER_LINKS.map((item) => (
                <li key={item.href}>
                  <TransitionLink href={item.href} className="link-draw pb-0.5 text-beige-100/90 hover:text-beige-100">
                    {item.label}
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <p className="eyebrow text-(--muted)">{FOOTER.contactHeading}</p>
            <a href={mailtoHref(SITE.email)} className="link-u mt-6 inline-block break-all text-beige-100">
              {SITE.email}
            </a>
            <p className="mt-5 text-sm text-(--muted)">{FOOTER.promise}</p>
          </div>
        </div>

        <p
          aria-hidden
          className="mt-10 -ml-[0.04em] font-serif text-[clamp(3.5rem,20vw,18rem)] leading-[0.82] font-light tracking-[-0.05em] whitespace-nowrap text-maroon-800 select-none"
        >
          {SITE.name}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-6 text-sm text-(--muted)">
          <p>
            © <CopyrightYear /> {SITE.name}. {FOOTER.rights}
          </p>
          <p>
            {FOOTER.credit.prefix}{" "}
            <a
              href={FOOTER.credit.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={FOOTER.credit.label}
              data-test={FOOTER_TEST_IDS.credit}
              className="link-u font-medium text-beige-100"
            >
              {FOOTER.credit.name}
            </a>
          </p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
