"use client";

import { clsx } from "clsx";
import { useMemo, useState } from "react";

import type { Find } from "@/content/finds";
import { FindCard } from "@/features/finds/FindCard/FindCard";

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
      {shouldShowFilters(options) ? (
        <div role="group" aria-label={FINDS_CATALOGUE_COPY.filterLabel} className="mb-10 flex flex-wrap gap-2">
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
      <p aria-live="polite" data-test={FINDS_CATALOGUE_TEST_IDS.resultCount} className="sr-only">
        {FINDS_CATALOGUE_COPY.resultCount(visibleFinds.length)}
      </p>

      <div data-test={FINDS_CATALOGUE_TEST_IDS.list} className="grid gap-x-[1.6rem] gap-y-[2.2rem] sm:grid-cols-2 lg:grid-cols-3">
        {/* Alternate cards sit lower: every second of two columns, the middle of three. */}
        {visibleFinds.map((find) => (
          <FindCard key={find.slug} find={find} className="sm:max-lg:even:mt-10 lg:nth-[3n+2]:mt-12" />
        ))}
      </div>
    </div>
  );
}
