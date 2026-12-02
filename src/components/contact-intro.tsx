"use client";

import { useReducedMotion } from "framer-motion";
import { div as MotionDiv } from "framer-motion/m";
import type { ReactNode } from "react";

export function ContactIntro({ children }: { children: ReactNode }) {
  const reduceMotion = useReducedMotion();

  return (
    <MotionDiv
      className="contact-section__intro"
      initial={false}
      whileInView={reduceMotion ? undefined : { opacity: [0.92, 1], y: [9, 0] }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      {children}
    </MotionDiv>
  );
}

