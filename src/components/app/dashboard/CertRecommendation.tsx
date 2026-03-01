"use client";

import { motion } from "framer-motion";
import { GlassCard, Button } from "@/components/ui";
import { Icon } from "@/components/icons";

export function CertRecommendation() {
  return (
    <GlassCard className="flex flex-wrap items-center gap-5 border-primary/30 bg-primary/[0.06] px-5 py-5">
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <Icon name="trophy" size={38} className="text-primary" />
      </motion.div>

      <div className="flex-1 min-w-[200px]">
        <p className="mb-1.5 font-mono text-[9px] uppercase tracking-widest text-primary">
          Certification Agent Recommendation
        </p>
        <p className="font-display text-lg font-extrabold text-fg">
          AZ-204: Developing Solutions for Microsoft Azure
        </p>
        <p className="mt-1 font-mono text-[10px] text-muted">
          3 slots available · Pearson VUE · Next: March 14, 2026 · Est.
          readiness: 94%
        </p>
      </div>

      <Button size="sm">Book Exam →</Button>
    </GlassCard>
  );
}
