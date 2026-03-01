"use client";

import { Suspense } from "react";
import { useDemoMode } from "@/hooks/useDemoMode";

function DemoModeInner() {
  useDemoMode();
  return null;
}

/** Drop into any layout — auto-fills assessment when ?demo=true is present. */
export function DemoModeGuard() {
  return (
    <Suspense>
      <DemoModeInner />
    </Suspense>
  );
}
