import { clsx } from "clsx";
import type { ReactNode } from "react";

import { Emphasis } from "@/components/ui/Emphasis/Emphasis";
import { Eyebrow } from "@/components/ui/Eyebrow/Eyebrow";
import { Reveal } from "@/components/ui/Reveal/Reveal";

type Props = {
  eyebrow: string;
  index?: number;
  title: string;
  body?: string;
  /** Rendered under the body: links, buttons */
  children?: ReactNode;
  size?: "md" | "lg";
  className?: string;
  titleClassName?: string;
};

/** The eyebrow + display heading + lead that opens most sections. */
export function SectionIntro({
  eyebrow,
  index,
  title,
  body,
  children,
  size = "lg",
  className,
  titleClassName,
}: Props) {
  return (
    <Reveal className={clsx("flex flex-col gap-6", className)}>
      <Eyebrow index={index}>{eyebrow}</Eyebrow>
      <h2
        className={clsx(
          "font-serif",
          size === "lg" ? "text-display-lg" : "text-display-md",
          titleClassName,
        )}
      >
        <Emphasis text={title} />
      </h2>
      {body ? <p className="max-w-[46ch] text-lead text-(--muted)">{body}</p> : null}
      {children}
    </Reveal>
  );
}
