"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui";
import { cn } from "@/lib/cn";

const LOG_LINES = [
  { agent: "SkillProfilerAgent", msg: "Building learner profile…", color: "text-primary" },
  { agent: "EligibilityAgent", msg: "Checking AZ-204 prerequisites via MCP…", color: "text-muted" },
  { agent: "LearnPathRAGAgent", msg: "Querying microsoft.learn.mcp…", color: "text-purple" },
  { agent: "PlannerAgent", msg: "Pipeline ready → routing to LearnPath", color: "text-glow" },
];

const LINE_DELAY = 560;

interface GenerationLogProps {
  onComplete: () => void;
}

export function GenerationLog({ onComplete }: GenerationLogProps) {
  const [visibleLines, setVisibleLines] = useState(0);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];

    LOG_LINES.forEach((_, i) => {
      timers.push(setTimeout(() => setVisibleLines(i + 1), (i + 1) * LINE_DELAY));
    });

    timers.push(
      setTimeout(onComplete, LOG_LINES.length * LINE_DELAY + 400),
    );

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="mt-5"
    >
      <GlassCard className="overflow-hidden px-4 py-4">
        <div className="mb-2 flex items-center gap-2">
          <span className="h-2 w-2 animate-spin rounded-full border-[1.5px] border-muted border-t-glow" />
          <span className="font-mono text-[9px] uppercase tracking-wider text-muted">
            Agents processing…
          </span>
        </div>

        <div className="space-y-1 font-mono text-[10px] leading-[2.2]">
          {LOG_LINES.slice(0, visibleLines).map((line, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2 }}
              className={cn(line.color)}
            >
              <span className="text-primary">›</span>{" "}
              <span className="text-primary">[{line.agent}]</span>{" "}
              <span>{line.msg}</span>
            </motion.div>
          ))}
        </div>
      </GlassCard>
    </motion.div>
  );
}
