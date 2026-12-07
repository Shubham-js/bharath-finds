import type { Find } from "@/content/finds";

import { ALL_CATEGORIES } from "./constant";

export type CategoryOption = {
  value: string;
  count: number;
};

/** "All" first, then each category in the order it first appears, with its count. */
export function buildCategoryOptions(finds: readonly Find[]): CategoryOption[] {
  const counts = new Map<string, number>();
  for (const find of finds) counts.set(find.category, (counts.get(find.category) ?? 0) + 1);

  return [
    { value: ALL_CATEGORIES, count: finds.length },
    ...Array.from(counts, ([value, count]) => ({ value, count })),
  ];
}

export function filterFindsByCategory(finds: readonly Find[], category: string): readonly Find[] {
  return category === ALL_CATEGORIES ? finds : finds.filter((find) => find.category === category);
}

/** Filters only earn their place once there is more than one category to choose between. */
export function shouldShowFilters(options: readonly CategoryOption[]): boolean {
  return options.length > 2;
}
