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
      <div className="shell py-[clamp(6rem,13vw,11rem)]">
        <Eyebrow index={1}>{HOME_MANIFESTO.eyebrow}</Eyebrow>

        <p ref={paragraphRef} className="mt-10 max-w-[26ch] font-serif text-display-lg font-light">
          {WORDS.map((word, index) => (
            <span key={index}>
              <FadingToken progress={scrollYProgress} range={getTokenRange(index, WORDS.length)}>
                {word}
              </FadingToken>{" "}
            </span>
          ))}
        </p>

        <Reveal className="mt-16 grid gap-8 border-t border-(--line) pt-8 md:grid-cols-12">
          <p className="max-w-[42ch] text-lead text-(--muted) md:col-span-6 md:col-start-7">{HOME_MANIFESTO.aside}</p>
          <TransitionLink
            href={HOME_MANIFESTO.cta.href}
            className="group inline-flex items-center gap-3 self-start font-semibold md:col-span-4 md:col-start-1 md:row-start-1"
          >
            <span className="link-u">{HOME_MANIFESTO.cta.label}</span>
            <ArrowRight className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-1" />
          </TransitionLink>
        </Reveal>
      </div>
    </section>
  );
}
