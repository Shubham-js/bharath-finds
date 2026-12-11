"use client";

import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef, type ReactNode } from "react";

import { ArrowRight } from "@/components/ui/icons/icons";
import { Eyebrow } from "@/components/ui/Eyebrow/Eyebrow";
import { Reveal } from "@/components/ui/Reveal/Reveal";
import { TransitionLink } from "@/components/ui/TransitionLink/TransitionLink";
import { HOME_MANIFESTO } from "@/content/home";

import { getTokenRange, splitIntoWords } from "./helper";

const WORDS = splitIntoWords(HOME_MANIFESTO.statement);
const DIMMED_OPACITY = 0.14;

type TokenProps = {
  progress: MotionValue<number>;
  range: [number, number];
  children: ReactNode;
  className?: string;
};

function FadingToken({ progress, range, children, className }: TokenProps) {
  const opacity = useTransform(progress, range, [DIMMED_OPACITY, 1]);
  return (
    <motion.span style={{ opacity }} className={className}>
      {children}
    </motion.span>
  );
}

export function Manifesto() {
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: paragraphRef,
    offset: ["start 0.85", "end 0.45"],
  });

  return (
    <section className="surface-light bg-beige-100">
      <div className="shell py-section">
        <Eyebrow>{HOME_MANIFESTO.eyebrow}</Eyebrow>

        <p ref={paragraphRef} className="mt-8 max-w-[30ch] text-h2 font-normal">
          {WORDS.map((word, index) => (
            <span key={index}>
              <FadingToken progress={scrollYProgress} range={getTokenRange(index, WORDS.length)}>
                {word}
              </FadingToken>{" "}
            </span>
          ))}
        </p>

        <Reveal className="mt-16 flex flex-col items-start gap-8 border-t border-(--line) pt-8">
          <p className="max-w-[42ch] text-lead text-(--muted)">{HOME_MANIFESTO.aside}</p>
          <TransitionLink href={HOME_MANIFESTO.cta.href} className="group inline-flex items-center gap-3 font-semibold">
            <span className="link-u">{HOME_MANIFESTO.cta.label}</span>
            <ArrowRight className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-1" />
          </TransitionLink>
        </Reveal>
      </div>
    </section>
  );
}
