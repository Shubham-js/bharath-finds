import { clsx } from "clsx";

import type { LabelledValue } from "@/types/content";

type Props = {
  items: readonly LabelledValue[];
  columns?: 2 | 3;
  className?: string;
};

const COLUMN_CLASS: Record<NonNullable<Props["columns"]>, string> = {
  2: "grid-cols-2",
  3: "grid-cols-3",
};

/** A row of small labelled facts, e.g. under a page title. */
export function FactList({ items, columns = 3, className }: Props) {
  return (
    <dl className={clsx("grid gap-6", COLUMN_CLASS[columns], className)}>
      {items.map((item) => (
        <div key={item.label}>
          <dt className="eyebrow text-(--muted)">{item.label}</dt>
          <dd className="mt-2 font-serif text-lg leading-snug font-light sm:text-xl">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
