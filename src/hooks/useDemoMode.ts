"use client";

import { useEffect, useRef } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useAppStore } from "@/lib/store";

const DEMO_FORM = {
  cert: "az-204",
  level: "intermediate",
  domains: ["Azure Compute", "Serverless", "Security"],
  hours: "12–20",
  examDate: "",
} as const;

/**
 * When `?demo=true` is in the URL, pre-fill the assessment form and
 * navigate straight to the assessment page on the last step so the
 * user can just click "Generate Learning Path" to kick off the pipeline.
 *
 * Drop this into a layout or page that mounts early.
 */
export function useDemoMode() {
  const params = useSearchParams();
  const router = useRouter();
  const update = useAppStore((s) => s.updateAssessmentForm);
  const setStep = useAppStore((s) => s.setAssessmentStep);
  const ran = useRef(false);

  const isDemo = params.get("demo") === "true";

  useEffect(() => {
    if (!isDemo || ran.current) return;
    ran.current = true;

    // Pre-fill the form
    update({
      cert: DEMO_FORM.cert,
      level: DEMO_FORM.level,
      domains: [...DEMO_FORM.domains],
      hours: DEMO_FORM.hours,
    });

    // Jump to the last wizard step (Availability, step 3)
    setStep(3);

    // Navigate to assessment if not already there
    router.push("/assessment");
  }, [isDemo, update, setStep, router]);

  return isDemo;
}
