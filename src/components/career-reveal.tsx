"use client";

import { useReducedMotion } from "framer-motion";
import { div as MotionDiv } from "framer-motion/m";
import type { ReactNode } from "react";

export function CareerReveal({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();

  return (
    <MotionDiv
      initial={false}
      whileInView={reduceMotion ? undefined : { opacity: [0.91, 1], y: [10, 0] }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      {children}
    </MotionDiv>
  );
}

