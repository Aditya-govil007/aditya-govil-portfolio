"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const currentYear = () => new Date().getFullYear();

export function CopyrightYear({ initialYear }: { initialYear: number }) {
  return useSyncExternalStore(subscribe, currentYear, () => initialYear);
}

