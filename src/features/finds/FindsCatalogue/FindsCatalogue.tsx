"use client";

import { clsx } from "clsx";
import { useMemo, useState } from "react";

import type { Find } from "@/content/finds";
import { FindFeature } from "@/features/finds/FindFeature/FindFeature";

import { ALL_CATEGORIES, FINDS_CATALOGUE_COPY, FINDS_CATALOGUE_TEST_IDS } from "./constant";
import { buildCategoryOptions, filterFindsByCategory, shouldShowFilters } from "./helper";

type Props = {
  finds: readonly Find[];
};

export function FindsCatalogue({ finds }: Props) {
  const [category, setCategory] = useState<string>(ALL_CATEGORIES);
  const options = useMemo(() => buildCategoryOptions(finds), [finds]);
  const visibleFinds = useMemo(() => filterFindsByCategory(finds, category), [finds, category]);

  return (
    <div data-test={FINDS_CATALOGUE_TEST_IDS.root}>
      <div className="flex flex-wrap items-center justify-between gap-6 border-b border-(--line) pb-6">
        {shouldShowFilters(options) ? (
          <div role="group" aria-label={FINDS_CATALOGUE_COPY.filterLabel} className="flex flex-wrap gap-2">
            {options.map((option) => {
              const isActive = option.value === category;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setCategory(option.value)}
                  data-test={FINDS_CATALOGUE_TEST_IDS.filter}
                  className={clsx(
                    "inline-flex h-11 items-center gap-2 rounded-full border px-5 text-sm font-semibold transition-colors duration-300",
                    isActive
                      ? "border-maroon-700 bg-maroon-700 text-beige-100"
                      : "border-(--line) hover:border-maroon-700",
                  )}
                >
                  {option.value}
                  <span className={clsx("tabular-nums", isActive ? "text-beige-100/70" : "text-(--muted)")}>
                    {option.count}
                  </span>
                </button>
              );
            })}
          </div>
        ) : null}
        <p
          aria-live="polite"
          data-test={FINDS_CATALOGUE_TEST_IDS.resultCount}
          className="eyebrow ml-auto text-(--muted)"
        >
          {FINDS_CATALOGUE_COPY.resultCount(visibleFinds.length)}
        </p>
      </div>

      <div data-test={FINDS_CATALOGUE_TEST_IDS.list} className="mt-[clamp(3rem,6vw,5rem)] flex flex-col gap-[clamp(5rem,10vw,8rem)]">
        {visibleFinds.map((find, index) => (
          <FindFeature key={find.slug} find={find} index={index} />
        ))}
      </div>
    </div>
  );
}
