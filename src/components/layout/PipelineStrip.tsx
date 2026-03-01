"use client";

import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { StepIndicator } from "@/components/ui";
import { AGENTS } from "@/data/agents";
import { useAppStore, PIPELINE_LABELS } from "@/lib/store";
import { Icon } from "@/components/icons";
import type { IconName } from "@/components/icons";

/* Maps route segments → pipeline step index */
const ROUTE_STEP: Record<string, number> = {
  assessment: 0,
  paths: 2,
  plan: 3,
  quiz: 4,
  dashboard: 5,
};

function stepState(index: number, current: number) {
  if (index < current) return "done" as const;
  if (index === current) return "active" as const;
  return "waiting" as const;
}

/**
 * Horizontal pipeline strip for the app shell.
 * Highlights the current stage based on route + Zustand state.
 */
export function PipelineStrip() {
  const pathname = usePathname();
  const pipelineStep = useAppStore((s) => s.pipelineStep);

  // Derive active step: route takes priority if it maps to a step, else use store
  const segment = pathname.split("/").filter(Boolean).pop() ?? "";
  const routeStep = ROUTE_STEP[segment];
  const activeStep = routeStep ?? pipelineStep;

  return (
    <div
      className={cn(
        "flex items-center gap-1 overflow-x-auto px-4 py-2.5 sm:justify-center sm:gap-2",
        "border-b border-border/40 bg-bg/60 backdrop-blur-lg",
        "scrollbar-none",
      )}
    >
      {PIPELINE_LABELS.map((label, i) => {
        const agent = AGENTS[i];
        const state = stepState(i, activeStep);

        return (
          <div key={label} className="flex items-center gap-1 sm:gap-2">
            {/* connector line */}
            {i > 0 && (
              <div
                className={cn(
                  "hidden h-px w-4 sm:block lg:w-8",
                  i <= activeStep ? "bg-primary/60" : "bg-border/50",
                )}
              />
            )}

            <div className="flex items-center gap-1.5">
              <StepIndicator step={i + 1} state={state} />

              <div className="flex items-center gap-1">
                {agent && (
                  <Icon
                    name={agent.icon as IconName}
                    size={13}
                    className={cn(
                      "shrink-0 transition-colors",
                      state === "active" && "text-glow",
                      state === "done" && "text-primary",
                      state === "waiting" && "text-muted",
                    )}
                  />
                )}
                <span
                  className={cn(
                    "whitespace-nowrap font-mono text-[9px] uppercase tracking-wider",
                    state === "active" && "text-glow",
                    state === "done" && "text-primary",
                    state === "waiting" && "text-muted",
                  )}
                >
                  {label}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
