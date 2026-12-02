"use client";

import { domAnimation, LazyMotion } from "framer-motion";
import type { ReactNode } from "react";

export function MotionFeatures({ children }: { children: ReactNode }) {
  return <LazyMotion features={domAnimation} strict>{children}</LazyMotion>;
}

