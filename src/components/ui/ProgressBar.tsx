"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

interface ProgressBarProps {
  /** 0–100 */
  value: number;
  /** Custom gradient or single color for the fill */
  color?: string;
  className?: string;
}

/**
 * Animated progress bar. The fill width animates smoothly via Framer Motion.
 */
export function ProgressBar({ value, color, className }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <div
      className={cn(
        "h-[3px] w-full overflow-hidden rounded-sm bg-border/60",
        className,
      )}
    >
      <motion.div
        className="h-full rounded-sm"
        style={{
          background:
            color ??
            "linear-gradient(90deg, var(--theme-primary), var(--theme-glow))",
          boxShadow: "0 0 8px rgba(92, 210, 230, 0.4)",
        }}
        initial={{ width: 0 }}
        animate={{ width: `${clamped}%` }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      />
    </div>
  );
}
