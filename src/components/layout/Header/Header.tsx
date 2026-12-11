"use client";

import { clsx } from "clsx";
import { usePathname } from "next/navigation";
import { useCallback, useRef, useState } from "react";

import { Logo } from "@/components/brand/Logo/Logo";
import { ButtonLink } from "@/components/ui/Button/Button";
import { TransitionLink } from "@/components/ui/TransitionLink/TransitionLink";
import { ROUTES } from "@/constants/routes";
import { ENQUIRE_NAV, PRIMARY_NAV } from "@/content/site";
import { isActivePath } from "@/utils/url";

import { HEADER_COPY, HEADER_TEST_IDS, MOBILE_MENU_ID } from "./constant";
import { getHeaderTone, isHeaderTransparent } from "./helper";
import { MobileMenu } from "./MobileMenu";
import { useHeaderScroll } from "./useHeaderScroll";

export function Header() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { isAtTop, isHidden } = useHeaderScroll(isMenuOpen);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const tone = getHeaderTone({ isMenuOpen });
  const isTransparent = isHeaderTransparent({ isAtTop, isMenuOpen });
  const isOnDark = tone === "onDark";
  const enquireCurrent = isActivePath(pathname, ENQUIRE_NAV.href) ? "page" : undefined;

  const dismissMenu = useCallback(() => {
    setIsMenuOpen(false);
    menuButtonRef.current?.focus();
  }, []);
  const closeMenuForNavigation = useCallback(() => setIsMenuOpen(false), []);

  return (
    <header
      data-test={HEADER_TEST_IDS.root}
      data-tone={tone}
      style={{ viewTransitionName: "site-header" }}
      className={clsx(
        "fixed inset-x-0 top-0 z-50 border-b transition-[translate,background-color,color,border-color] duration-500 ease-out-expo",
        isHidden && "-translate-y-full",
        isOnDark ? "surface-dark" : "surface-light",
        isTransparent
          ? "border-transparent bg-transparent"
          : "border-maroon-700/10 bg-beige-100/85 backdrop-blur-md backdrop-saturate-150",
      )}
    >
      <div className="shell flex h-(--header-h) items-center justify-between gap-6">
        <TransitionLink
          href={ROUTES.home}
          aria-label={HEADER_COPY.homeLabel}
          data-test={HEADER_TEST_IDS.homeLink}
          onClick={closeMenuForNavigation}
          className="-m-2 rounded-lg p-2"
        >
          <Logo />
        </TransitionLink>

        <nav aria-label={HEADER_COPY.mainNavLabel} data-test={HEADER_TEST_IDS.desktopNav} className="hidden lg:block">
          <ul className="flex items-center gap-10">
            {PRIMARY_NAV.map((item) => (
              <li key={item.href}>
                <TransitionLink
                  href={item.href}
                  aria-current={isActivePath(pathname, item.href) ? "page" : undefined}
                  data-test={HEADER_TEST_IDS.navLink}
                  className="link-draw pb-1 text-[0.95rem] font-medium"
                >
                  {item.label}
                </TransitionLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {/* Phones: a compact enquire button beside the menu, so it's one tap away. The open menu lists it instead. */}
          {isMenuOpen ? null : (
            <ButtonLink
              href={ENQUIRE_NAV.href}
              icon={false}
              data-test={HEADER_TEST_IDS.mobileEnquireLink}
              aria-current={enquireCurrent}
              className="btn-sm btn-accent btn-shine max-[359px]:hidden lg:hidden"
            >
              {ENQUIRE_NAV.label}
            </ButtonLink>
          )}
          <ButtonLink
            href={ENQUIRE_NAV.href}
            variant={isOnDark ? "light" : "primary"}
            icon={false}
            data-test={HEADER_TEST_IDS.enquireLink}
            aria-current={enquireCurrent}
            className="btn-sm btn-accent btn-shine hidden lg:inline-flex"
          >
            {ENQUIRE_NAV.label}
          </ButtonLink>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-expanded={isMenuOpen}
            aria-controls={MOBILE_MENU_ID}
            aria-label={isMenuOpen ? HEADER_COPY.closeMenu : HEADER_COPY.openMenu}
            data-test={HEADER_TEST_IDS.menuButton}
            className="group relative -mr-2 grid size-12 place-items-center rounded-full lg:hidden"
          >
            <span aria-hidden className="relative block h-3 w-6">
              <span className="absolute top-0 left-0 h-[1.5px] w-full rounded-full bg-current transition-transform duration-500 ease-out-expo group-aria-expanded:translate-y-[5.25px] group-aria-expanded:rotate-45" />
              <span className="absolute bottom-0 left-0 h-[1.5px] w-full rounded-full bg-current transition-transform duration-500 ease-out-expo group-aria-expanded:-translate-y-[5.25px] group-aria-expanded:-rotate-45" />
            </span>
          </button>
        </div>
      </div>

      <MobileMenu
        isOpen={isMenuOpen}
        pathname={pathname}
        onDismiss={dismissMenu}
        onNavigate={closeMenuForNavigation}
      />
    </header>
  );
}
