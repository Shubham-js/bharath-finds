"use client";

import { motion, type HTMLMotionProps } from "motion/react";

import { EASE_OUT_EXPO, REVEAL_DURATION, REVEAL_VIEWPORT } from "@/constants/motion";

type Props = HTMLMotionProps<"div"> & {
  delay?: number;
  /** Starting vertical offset in px */
  offset?: number;
};

/** Fades and lifts its children into place the first time they scroll into view. */
export function Reveal({ delay = 0, offset = 28, children, ...props }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: offset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={REVEAL_VIEWPORT}
      transition={{ duration: REVEAL_DURATION, ease: EASE_OUT_EXPO, delay }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
