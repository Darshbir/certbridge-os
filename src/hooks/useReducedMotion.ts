"use client";

import { useEffect, useState } from "react";

/**
 * Returns `true` when the user has `prefers-reduced-motion: reduce` enabled.
 *
 * Use this to disable Framer Motion animations that aren't caught by
 * the CSS-level `@media (prefers-reduced-motion)` rule in globals.css.
 */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mql.matches);

    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);

  return reduced;
}
