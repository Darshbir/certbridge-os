import { cn } from "@/lib/cn";
import { Check } from "lucide-react";

interface StepIndicatorProps {
  /** Step number (1-based) */
  step: number;
  /** Current progress state */
  state: "done" | "active" | "waiting";
  /** Override the displayed label (defaults to the step number) */
  label?: string;
  className?: string;
}

/**
 * Numbered circle step indicator used in the pipeline strip and wizard tabs.
 * Shows a check icon when done, a glow ring when active.
 */
export function StepIndicator({ step, state, label, className }: StepIndicatorProps) {
  return (
    <div
      className={cn(
        "flex h-7 w-7 shrink-0 items-center justify-center rounded-full",
        "font-mono text-[10px] transition-all duration-200",
        // States
        state === "done" && "border-[1.5px] border-primary bg-primary text-bg",
        state === "active" && [
          "border-[1.5px] border-glow/50 bg-glow/5 text-glow",
          "shadow-[0_0_14px_rgba(92,210,230,0.28)]",
        ],
        state === "waiting" && "border-[1.5px] border-border text-muted",
        className,
      )}
    >
      {state === "done" ? (
        <Check size={12} strokeWidth={2.5} />
      ) : (
        <span>{label ?? step}</span>
      )}
    </div>
  );
}
