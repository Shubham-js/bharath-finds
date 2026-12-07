"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef } from "react";

import { Logo } from "@/components/brand/Logo/Logo";
import { TransitionLink } from "@/components/ui/TransitionLink/TransitionLink";
import { DESKTOP_MEDIA_QUERY, EASE_IN_OUT_QUART, EASE_OUT_EXPO } from "@/constants/motion";
import { ENQUIRE_NAV, PRIMARY_NAV, SITE } from "@/content/site";
import { formatIndex } from "@/utils/text";
import { isActivePath, mailtoHref } from "@/utils/url";

import { HEADER_COPY, HEADER_TEST_IDS, INERT_WHEN_MENU_OPEN, MOBILE_MENU_ID } from "./constant";

type Props = {
  isOpen: boolean;
  pathname: string;
  /** Close and hand focus back to the menu button (Escape, resize). */
  onDismiss: () => void;
  /** Close after following a link; focus moves with the navigation. */
  onNavigate: () => void;
};

const MENU_LINKS = [...PRIMARY_NAV, ENQUIRE_NAV];

export function MobileMenu({ isOpen, pathname, onDismiss, onNavigate }: Props) {
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  // While open: lock page scroll, make the page behind inert, close on Escape or on growing to desktop.
  useEffect(() => {
    if (!isOpen) return;

    const root = document.documentElement;
    const inertTargets = INERT_WHEN_MENU_OPEN.map((id) => document.getElementById(id)).filter(
      (element): element is HTMLElement => element !== null,
    );
    const desktop = window.matchMedia(DESKTOP_MEDIA_QUERY);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onDismiss();
    };
    const onBreakpoint = (event: MediaQueryListEvent) => {
      if (event.matches) onDismiss();
    };

    root.style.overflow = "hidden";
    inertTargets.forEach((element) => {
      element.inert = true;
    });
    firstLinkRef.current?.focus();
    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onBreakpoint);

    return () => {
      root.style.overflow = "";
      inertTargets.forEach((element) => {
        element.inert = false;
      });
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onBreakpoint);
    };
  }, [isOpen, onDismiss]);

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          id={MOBILE_MENU_ID}
          data-test={HEADER_TEST_IDS.mobileMenu}
          className="surface-dark fixed inset-0 -z-10 flex flex-col overflow-y-auto bg-maroon-900 lg:hidden"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.7, ease: EASE_IN_OUT_QUART }}
        >
          <nav
            aria-label={HEADER_COPY.mobileNavLabel}
            className="shell flex flex-1 flex-col justify-center pt-[calc(var(--header-h)+2rem)] pb-10"
          >
            <p className="eyebrow text-(--muted)">{HEADER_COPY.menuEyebrow}</p>
            <ul className="mt-6 divide-y divide-(--line) border-y border-(--line)">
              {MENU_LINKS.map((item, index) => {
                const isActive = isActivePath(pathname, item.href);
                return (
                  <li key={item.href} className="overflow-hidden">
                    <motion.div
                      initial={{ y: "100%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.8, ease: EASE_OUT_EXPO, delay: 0.25 + index * 0.06 }}
                    >
                      <TransitionLink
                        ref={index === 0 ? firstLinkRef : undefined}
                        href={item.href}
                        onClick={onNavigate}
                        aria-current={isActive ? "page" : undefined}
                        data-test={HEADER_TEST_IDS.mobileLink}
                        className="group flex items-baseline gap-5 py-4 font-serif text-[clamp(2.2rem,9vw,3.4rem)] leading-none font-light"
                      >
                        <span className="eyebrow w-7 text-brass tabular-nums">{formatIndex(index + 1)}</span>
                        <span className="transition-transform duration-500 ease-out-expo group-hover:translate-x-2 group-aria-[current=page]:italic">
                          {item.label}
                        </span>
                      </TransitionLink>
                    </motion.div>
                  </li>
                );
              })}
            </ul>

            <motion.div
              className="mt-12 flex flex-wrap items-end justify-between gap-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <div>
                <p className="eyebrow text-(--muted)">{HEADER_COPY.contactEyebrow}</p>
                <a href={mailtoHref(SITE.email)} className="link-u mt-3 inline-block text-beige-100">
                  {SITE.email}
                </a>
              </div>
              <Logo size="sm" className="opacity-60" />
            </motion.div>
          </nav>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
