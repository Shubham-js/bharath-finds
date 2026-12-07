import { clsx } from "clsx";

import { formatIndex } from "@/utils/text";

type Props = {
  children: string;
  /** Optional section number, rendered as "02 —" */
  index?: number;
  className?: string;
};

/** Small uppercase label that opens a section, optionally numbered. */
export function Eyebrow({ children, index, className }: Props) {
  return (
    <p className={clsx("eyebrow flex items-center gap-3 text-(--muted)", className)}>
      {index !== undefined ? (
        <>
          <span className="text-(--em) tabular-nums">{formatIndex(index)}</span>
          <span aria-hidden className="h-px w-8 bg-current opacity-40" />
        </>
      ) : null}
      <span>{children}</span>
    </p>
  );
}
