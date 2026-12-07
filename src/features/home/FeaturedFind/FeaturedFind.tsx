"use client";

import { clsx } from "clsx";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";

import { ButtonLink } from "@/components/ui/Button/Button";
import { ArrowRight } from "@/components/ui/icons/icons";
import { SectionIntro } from "@/components/ui/SectionIntro/SectionIntro";
import { EASE_OUT_EXPO } from "@/constants/motion";
import { FINDS } from "@/content/finds";
import { HOME_FEATURED } from "@/content/home";
import { getRovingIndex } from "@/utils/collection";
import { formatIndex } from "@/utils/text";
import { enquireAboutProduct } from "@/utils/url";

import { FEATURED_FIND_FACT_LABELS, FEATURED_FIND_IDS, FEATURED_FIND_TEST_IDS } from "./constant";

const FEATURED = FINDS[0];

const FACTS = [
  { label: FEATURED_FIND_FACT_LABELS.region, value: FEATURED.region },
  { label: FEATURED_FIND_FACT_LABELS.season, value: FEATURED.season },
  { label: FEATURED_FIND_FACT_LABELS.supply, value: FEATURED.supply },
];

/** Showcases the lead find with its forms as a vertical tab list; the arch shows the selected form. */
export function FeaturedFind() {
  const [active, setActive] = useState(0);
  // Increments on every change so the newest image always stacks on top while it wipes in.
  const [revision, setRevision] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const images = FEATURED.images;
  const image = images[active];

  const select = (index: number) => {
    if (index === active) return;
    setActive(index);
    setRevision((value) => value + 1);
  };

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const next = getRovingIndex(event.key, active, images.length);
    if (next === null) return;
    event.preventDefault();
    select(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section data-test={FEATURED_FIND_TEST_IDS.root} className="surface-dark relative overflow-hidden bg-maroon-900">
      <div className="shell grid gap-16 py-[clamp(6rem,12vw,10rem)] lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col lg:col-span-6">
          <SectionIntro index={3} eyebrow={HOME_FEATURED.eyebrow} title={HOME_FEATURED.title} titleClassName="max-w-[14ch]" />
          <p className="mt-6 max-w-[46ch] text-(--muted)">{FEATURED.description}</p>

          <dl className="mt-10 grid grid-cols-3 gap-4 border-y border-(--line) py-6">
            {FACTS.map((fact) => (
              <div key={fact.label}>
                <dt className="eyebrow text-brass/80">{fact.label}</dt>
                <dd className="mt-1.5 font-serif text-lg font-light sm:text-xl">{fact.value}</dd>
              </div>
            ))}
          </dl>

          <p id={FEATURED_FIND_IDS.formsLabel} className="eyebrow mt-12 text-(--muted)">
            {HOME_FEATURED.formsLabel}
          </p>
          <div
            role="tablist"
            aria-labelledby={FEATURED_FIND_IDS.formsLabel}
            aria-orientation="vertical"
            className="mt-3 border-t border-(--line)"
          >
            {images.map((item, index) => {
              const isSelected = index === active;
              return (
                <button
                  key={item.caption}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  id={FEATURED_FIND_IDS.tab(index)}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  aria-controls={FEATURED_FIND_IDS.panel}
                  tabIndex={isSelected ? 0 : -1}
                  data-test={FEATURED_FIND_TEST_IDS.tab}
                  onClick={() => select(index)}
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") select(index);
                  }}
                  onKeyDown={onTabKeyDown}
                  className="group flex w-full items-center gap-5 border-b border-(--line) py-4 text-left sm:gap-7 sm:py-5"
                >
                  <span className={clsx("eyebrow tabular-nums transition-colors duration-500", isSelected ? "text-brass" : "text-(--muted)")}>
                    {formatIndex(index + 1)}
                  </span>
                  <span
                    className={clsx(
                      "font-serif text-display-sm font-light transition-[translate,opacity] duration-700 ease-out-expo",
                      isSelected ? "translate-x-2 italic" : "opacity-55 group-hover:opacity-90",
                    )}
                  >
                    {item.caption}
                  </span>
                  <ArrowRight
                    className={clsx(
                      "ml-auto size-5 text-brass transition-[opacity,translate] duration-500 ease-out-expo",
                      isSelected ? "opacity-100" : "-translate-x-3 opacity-0",
                    )}
                  />
                </button>
              );
            })}
          </div>

          <ButtonLink href={enquireAboutProduct(FEATURED.name)} variant="light" className="mt-12 self-start">
            {HOME_FEATURED.primaryCtaLabel}
          </ButtonLink>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <div
            id={FEATURED_FIND_IDS.panel}
            role="tabpanel"
            aria-labelledby={FEATURED_FIND_IDS.tab(active)}
            data-test={FEATURED_FIND_TEST_IDS.panel}
            className="mx-auto max-w-[26rem] lg:sticky lg:top-[calc(var(--header-h)+2.5rem)] lg:max-w-none"
          >
            <div className="arch-ogee relative aspect-[4/5.2] overflow-hidden bg-maroon-800">
              <AnimatePresence initial={false}>
                <motion.div
                  key={revision}
                  className="absolute inset-0"
                  style={{ zIndex: revision }}
                  initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
                  animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                  exit={{ opacity: 0, transition: { delay: 0.6, duration: 0.2 } }}
                  transition={{ duration: 1, ease: EASE_OUT_EXPO }}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(min-width: 1024px) 36vw, 26rem"
                    placeholder="blur"
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
            <p
              data-test={FEATURED_FIND_TEST_IDS.caption}
              className="mt-5 flex items-center justify-between text-sm text-(--muted)"
            >
              <span>{image.alt}</span>
              <span className="ml-6 shrink-0 tabular-nums text-brass">
                {formatIndex(active + 1)} / {formatIndex(images.length)}
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
