"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassCard, Skeleton } from "@/components/ui";
import { Icon, type IconName } from "@/components/icons";
import { cn } from "@/lib/cn";

interface AgentStep {
  agent: string;
  icon: IconName;
  color: string;
  message: string;
}

interface AgentProcessingProps {
  steps: AgentStep[];
  /** Called when all steps have been shown */
  onComplete?: () => void;
  /** ms per step — defaults to 700 */
  stepDelay?: number;
}

/**
 * Full-screen overlay showing a sequential "agent processing" animation.
 * Each step fades in on a timer, then `onComplete` fires.
 */
export function AgentProcessing({
  steps,
  onComplete,
  stepDelay = 700,
}: AgentProcessingProps) {
  const [visibleCount, setVisibleCount] = useState(0);

  useEffect(() => {
    if (visibleCount >= steps.length) {
      const done = setTimeout(() => onComplete?.(), 400);
      return () => clearTimeout(done);
    }
    const timer = setTimeout(
      () => setVisibleCount((c) => c + 1),
      visibleCount === 0 ? 300 : stepDelay,
    );
    return () => clearTimeout(timer);
  }, [visibleCount, steps.length, stepDelay, onComplete]);

  const running = visibleCount < steps.length;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-bg/80 backdrop-blur-xl"
    >
      <GlassCard className="w-full max-w-md px-6 py-6">
        {/* Header */}
        <div className="mb-5 flex items-center gap-2 border-b border-border/50 pb-3">
          {running && (
            <span className="h-[7px] w-[7px] rounded-full bg-amber animate-pulse-dot" />
          )}
          {!running && (
            <Icon name="check-circle" size={14} className="text-primary" />
          )}
          <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-muted">
            {running
              ? "Agent Pipeline · Processing"
              : "Pipeline Complete"}
          </span>
        </div>

        {/* Steps */}
        <div className="space-y-2">
          <AnimatePresence>
            {steps.slice(0, visibleCount).map((step, i) => {
              const isCurrent = i === visibleCount - 1 && running;
              return (
                <motion.div
                  key={step.agent}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2 }}
                  className={cn(
                    "flex items-center gap-3 rounded-sm px-3 py-2.5",
                    "border border-border/50 bg-bg/40",
                    isCurrent && "border-glow/30 bg-glow/[0.04]",
                  )}
                >
                  <div
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded"
                    style={{ background: `${step.color}18`, color: step.color }}
                  >
                    <Icon name={step.icon} size={14} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-mono text-[10px] tracking-[0.04em] text-text">
                      {step.agent}
                    </div>
                    <div className="mt-0.5 text-[11px] font-light text-muted">
                      {step.message}
                    </div>
                  </div>
                  {isCurrent ? (
                    <span className="h-1.5 w-1.5 rounded-full bg-amber animate-pulse-dot" />
                  ) : (
                    <Icon name="check" size={12} className="text-primary" />
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>

          {/* Skeleton placeholders for pending steps */}
          {steps.slice(visibleCount).map((step) => (
            <div
              key={step.agent}
              className="flex items-center gap-3 rounded-sm border border-border/30 px-3 py-2.5 opacity-40"
            >
              <Skeleton className="h-7 w-7 rounded" />
              <div className="flex-1 space-y-1.5">
                <Skeleton className="h-2.5 w-24" />
                <Skeleton className="h-2 w-40" />
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </motion.div>
  );
}
