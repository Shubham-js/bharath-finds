import { clsx } from "clsx";
import type { ElementType, ReactNode } from "react";

import { Emphasis } from "@/components/ui/Emphasis/Emphasis";
import { lineRevealStyle } from "@/utils/style";

type Props = {
  lines: readonly string[];
  as?: ElementType;
  className?: string;
  /** Delay before the first line, in ms */
  delay?: number;
  /** Extra content rendered inside the heading after the lines (e.g. a secondary sentence) */
  children?: ReactNode;
};

/**
 * Display heading whose lines rise out of a mask on first paint.
 * Pure CSS, so it plays immediately and never waits on hydration.
 */
export function LineReveal({ lines, as: Tag = "h1", className, delay = 0, children }: Props) {
  return (
    <Tag className={clsx("font-serif", className)}>
      {lines.map((line, index) => (
        <span
          key={line}
          className="line-mask"
          style={lineRevealStyle(index, delay)}
        >
          <span>
            <Emphasis text={line} />
          </span>
        </span>
      ))}
      {children}
    </Tag>
  );
}
