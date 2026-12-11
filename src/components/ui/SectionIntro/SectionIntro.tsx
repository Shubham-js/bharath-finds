import { clsx } from "clsx";
import type { ReactNode } from "react";

import { Emphasis } from "@/components/ui/Emphasis/Emphasis";
import { Eyebrow } from "@/components/ui/Eyebrow/Eyebrow";
import { Reveal } from "@/components/ui/Reveal/Reveal";

type Props = {
  eyebrow: string;
  title: string;
  body?: string;
  /** Rendered under the body: links, buttons */
  children?: ReactNode;
  className?: string;
  titleClassName?: string;
};

/** The eyebrow + section title + lead that opens most sections. */
export function SectionIntro({ eyebrow, title, body, children, className, titleClassName }: Props) {
  return (
    <Reveal className={clsx("flex flex-col gap-6", className)}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className={clsx("text-h2", titleClassName)}>
        <Emphasis text={title} />
      </h2>
      {body ? <p className="max-w-[46ch] text-lead text-(--muted)">{body}</p> : null}
      {children}
    </Reveal>
  );
}
