"use client";

import { ArrowUp } from "@/components/ui/icons/icons";
import { FOOTER } from "@/content/site";

import { FOOTER_TEST_IDS } from "./constant";

export function BackToTop() {
  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      data-test={FOOTER_TEST_IDS.backToTop}
      className="group inline-flex items-center gap-3 text-sm font-medium text-maroon-700"
    >
      {FOOTER.backToTop}
      <span className="grid size-10 place-items-center rounded-full border border-(--line) transition-colors duration-500 group-hover:border-maroon-700 group-hover:bg-maroon-700 group-hover:text-beige-100">
        <ArrowUp className="size-4 transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5" />
      </span>
    </button>
  );
}
