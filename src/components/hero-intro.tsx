"use client";

import { useReducedMotion } from "framer-motion";
import { div as MotionDiv } from "framer-motion/m";
import type { ReactNode } from "react";

export function HeroIntro({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();

  return (
    <MotionDiv
      className="hero__intro"
      initial={false}
      animate={reduceMotion ? { opacity: 1, y: 0 } : { opacity: [0.94, 1], y: [8, 0] }}
      transition={{ duration: reduceMotion ? 0 : 0.55, ease: "easeOut" }}
    >
      {children}
    </MotionDiv>
  );
}

