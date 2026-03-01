"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/ui";
import { cn } from "@/lib/cn";

const LOGS = [
  { t: "09:41:03", agent: "SkillProfilerAgent", msg: "Learner profile built — Level: Intermediate, Target: AZ-204", status: "done" },
  { t: "09:41:05", agent: "EligibilityAgent", msg: "Prerequisites verified — No blockers for AZ-204", status: "done" },
  { t: "09:41:08", agent: "LearnPathRAGAgent", msg: "MCP query complete — 4 paths ranked, top match 98%", status: "done" },
  { t: "09:41:12", agent: "StudyPlanAgent", msg: "4-week plan generated — 46h total, 4 milestones", status: "done" },
  { t: "09:42:30", agent: "NotificationAgent", msg: "12 reminder emails scheduled via SMTP", status: "done" },
  { t: "10:15:44", agent: "AssessmentAgent", msg: "Practice test complete — Score: 67% — PASSED", status: "done" },
  { t: "10:15:46", agent: "OrchestratorAgent", msg: "Score above threshold — Routing to CertificationAgent", status: "active" },
  { t: "10:15:47", agent: "CertificationAgent", msg: "AZ-204 exam scheduled — 3 available slots identified", status: "active" },
] as const;

export function ActivityLog() {
  return (
    <GlassCard className="overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-border/50 px-4 py-2.5">
        <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse-dot" />
        <span className="font-mono text-[9px] uppercase tracking-wider text-muted">
          Agent Activity Log · Live
        </span>
      </div>

      {/* Log lines */}
      <div className="px-1 py-1">
        {LOGS.map((log, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.25, delay: i * 0.06 }}
            className={cn(
              "flex items-center gap-2 px-3 py-[7px] font-mono text-[10px]",
              log.status === "active" && "bg-primary/[0.05]",
            )}
          >
            <span className="min-w-[52px] shrink-0 text-muted/40 text-[9px]">
              {log.t}
            </span>
            <span
              className={cn(
                "min-w-[155px] shrink-0",
                log.status === "active" ? "text-primary" : "text-purple",
              )}
            >
              [{log.agent}]
            </span>
            <span
              className={cn(
                "flex-1",
                log.status === "active" ? "text-fg" : "text-muted",
              )}
            >
              {log.msg}
            </span>
            <span
              className={cn(
                "shrink-0 text-[9px] tracking-wider",
                log.status === "done" ? "text-primary" : "text-amber",
                log.status === "active" && "animate-pulse-dot",
              )}
            >
              {log.status === "done" ? "● DONE" : "◌ RUNNING"}
            </span>
          </motion.div>
        ))}
      </div>
    </GlassCard>
  );
}
