"use client";

import { Icon, type IconName } from "@/components/icons";
import { GlassCard } from "@/components/ui";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/cn";

interface AgentNode {
  name: string;
  icon: IconName;
  color: string;
  description: string;
  status: "done" | "running" | "waiting";
}

const AGENTS: AgentNode[] = [
  {
    name: "SkillProfilerAgent",
    icon: "brain",
    color: "#1B998B",
    description: "Builds learner profile",
    status: "done",
  },
  {
    name: "EligibilityAgent",
    icon: "check-circle",
    color: "#3AA6B9",
    description: "Verifies prerequisites via MCP",
    status: "done",
  },
  {
    name: "LearnPathRAGAgent",
    icon: "search",
    color: "#C084FC",
    description: "Queries Microsoft Learn MCP",
    status: "running",
  },
  {
    name: "StudyPlanAgent",
    icon: "calendar",
    color: "#F4A261",
    description: "Builds timed plan + reminders",
    status: "waiting",
  },
  {
    name: "AssessmentAgent",
    icon: "file-edit",
    color: "#5CD2E6",
    description: "Generates practice tests",
    status: "waiting",
  },
  {
    name: "FeedbackAgent",
    icon: "rotate-ccw",
    color: "#E63946",
    description: "Identifies gaps, rewrites plan",
    status: "waiting",
  },
];

const STATUS_STYLES = {
  done: "text-primary bg-primary/10 border-primary/25",
  running: "text-amber bg-amber/10 border-amber/25 animate-pulse-dot",
  waiting: "text-muted bg-transparent border-border/50",
} as const;

const STATUS_LABELS = {
  done: "DONE",
  running: "RUNNING",
  waiting: "WAITING",
} as const;

export function AgentFlowCard({ className }: { className?: string }) {
  return (
    <GlassCard className={cn("p-6", className)}>
      {/* Header */}
      <div className="mb-5 flex items-center gap-2 border-b border-border/50 pb-3">
        <span className="h-[7px] w-[7px] rounded-full bg-primary animate-pulse-dot" />
        <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-muted">
          Orchestration Pipeline · Live View
        </span>
        <span className="ml-auto font-mono text-[9px] text-primary">● ACTIVE</span>
      </div>

      {/* Agent nodes */}
      <div className="flex flex-col gap-1.5">
        {AGENTS.map((agent, i) => (
          <div
            key={agent.name}
            className={cn(
              "flex items-center gap-3 rounded-sm px-3 py-2.5",
              "border border-border/50 bg-bg/40",
              "transition-colors duration-200",
              "hover:border-glow/30 hover:bg-glow/[0.03]",
            )}
            style={{
              animation: `float ${1.5 + i * 0.25}s ease-in-out infinite ${i * 0.15}s`,
            }}
          >
            {/* Icon */}
            <div
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded"
              style={{
                background: `${agent.color}16`,
                color: agent.color,
              }}
            >
              <Icon name={agent.icon} size={16} />
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="font-mono text-[10px] tracking-[0.04em] text-text">
                {agent.name}
              </div>
              <div className="text-[11px] font-light text-muted mt-0.5">
                {agent.description}
              </div>
            </div>

            {/* Status badge */}
            <span
              className={cn(
                "shrink-0 rounded-sm border px-2 py-0.5",
                "font-mono text-[9px] tracking-[0.05em]",
                STATUS_STYLES[agent.status],
              )}
            >
              {STATUS_LABELS[agent.status]}
            </span>
          </div>
        ))}
      </div>

      {/* Low-confidence loop */}
      <div className="mt-3 flex items-center gap-2 rounded-sm border border-danger/20 bg-danger/[0.05] px-3 py-2">
        <Icon name="rotate-ccw" size={12} className="shrink-0 text-danger/80" />
        <span className="font-mono text-[9px] tracking-[0.05em] text-danger/80">
          LOW-CONFIDENCE LOOP — triggers on score &lt;60%
        </span>
      </div>
    </GlassCard>
  );
}
