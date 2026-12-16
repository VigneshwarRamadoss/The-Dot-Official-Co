"use client";

import { useEffect, useState } from "react";

/**
 * SSR-safe reduced-motion hook.
 * Always initializes to `false` on both server and initial client hydration
 * pass, then synchronizes in `useEffect` so emulated or OS reduced-motion never
 * causes React hydration mismatches.
 */
export function useSafeReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
    };
  }, []);

  return reduced;
}
