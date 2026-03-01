"use client";

import { motion } from "framer-motion";
import { Icon, type IconName } from "@/components/icons";
import { GlassCard } from "@/components/ui";
import { cn } from "@/lib/cn";

interface PipelineAgent {
  name: string;
  icon: IconName;
  color: string;
  description: string;
}

const PIPELINE_AGENTS: PipelineAgent[] = [
  {
    name: "SkillProfilerAgent",
    icon: "brain",
    color: "#1B998B",
    description:
      "Assesses knowledge level, identifies weak domains, structures learner profile",
  },
  {
    name: "EligibilityAgent",
    icon: "check-circle",
    color: "#3AA6B9",
    description:
      "Checks cert prerequisites, experience recommendations, verifies via Microsoft Learn MCP",
  },
  {
    name: "LearnPathRAGAgent",
    icon: "search",
    color: "#C084FC",
    description:
      "Vector search over official syllabus via MCP — ranked paths with explainability",
  },
  {
    name: "StudyPlanAgent",
    icon: "calendar",
    color: "#F4A261",
    description:
      "Converts paths into weekly plan with hour allocations, milestones, and email reminders",
  },
  {
    name: "AssessmentAgent",
    icon: "file-edit",
    color: "#5CD2E6",
    description:
      "Generates practice questions targeting weak domains, evaluates domain readiness",
  },
  {
    name: "FeedbackAgent",
    icon: "rotate-ccw",
    color: "#E63946",
    description:
      "Identifies gaps, scores performance, triggers low-confidence loop if score <60%",
  },
];

interface Stat {
  value: string;
  label: string;
  color: string;
  shadow: string;
}

const STATS: Stat[] = [
  {
    value: "6",
    label: "Specialized Agents",
    color: "#5CD2E6",
    shadow: "rgba(92,210,230,0.38)",
  },
  {
    value: "MCP",
    label: "Microsoft Learn Connected",
    color: "#1B998B",
    shadow: "rgba(27,153,139,0.38)",
  },
  {
    value: "∞",
    label: "Adaptive Feedback Loops",
    color: "#F4A261",
    shadow: "rgba(244,162,97,0.38)",
  },
  {
    value: "25%",
    label: "Reasoning Score Weight",
    color: "#C084FC",
    shadow: "rgba(192,132,252,0.38)",
  },
];

const nodeVariant = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

export function PipelinePreview() {
  return (
    <section id="pipeline" className="px-6 py-20 sm:px-12">
      <div className="mx-auto max-w-[1200px]">
        {/* Section header */}
        <div className="mb-1.5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-glow">
          <Icon name="diamond" size={10} className="text-muted" />
          Architecture
        </div>
        <h2 className="mb-2.5 font-display text-[clamp(28px,3.5vw,42px)] font-extrabold">
          The <span className="text-glow">6-Agent Pipeline</span>
        </h2>
        <p className="mb-10 max-w-[480px] text-[15px] font-light leading-relaxed text-muted">
          Each agent is purpose-built. The Orchestrator uses a Planner–Executor
          pattern to route work, retry on low confidence, and escalate to
          certification when ready.
        </p>

        {/* Grid: nodes + stats */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1fr_400px]">
          {/* Left — pipeline node list */}
          <div className="flex flex-col gap-2">
            {PIPELINE_AGENTS.map((agent, i) => (
              <motion.div
                key={agent.name}
                variants={nodeVariant}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: i * 0.08 }}
              >
                <GlassCard
                  className="flex items-center gap-3.5 px-4 py-3.5"
                  style={{ color: agent.color }}
                >
                  {/* Numbered circle */}
                  <div
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-[1.5px] font-mono text-[11px]"
                    style={{ borderColor: "currentColor" }}
                  >
                    {i + 1}
                  </div>

                  {/* Body */}
                  <div className="flex-1 min-w-0">
                    <div className="font-display text-sm font-semibold text-text">
                      {agent.name}
                    </div>
                    <div className="mt-0.5 text-xs font-light text-muted">
                      {agent.description}
                    </div>
                  </div>

                  {/* Icon tag */}
                  <span
                    className="flex shrink-0 items-center justify-center rounded-[1px] border px-2 py-1 font-mono text-[9px] tracking-[0.06em]"
                    style={{
                      background: `${agent.color}14`,
                      borderColor: `${agent.color}33`,
                      color: agent.color,
                    }}
                  >
                    <Icon name={agent.icon} size={12} />
                  </span>
                </GlassCard>
              </motion.div>
            ))}

            {/* Self-correction loop */}
            <div className="mt-2 rounded-sm border border-dashed border-danger/30 bg-danger/[0.05] px-4 py-3 font-mono text-[10px] leading-loose tracking-[0.05em] text-danger/80">
              <span className="mr-1.5 inline-flex items-center gap-1.5">
                <Icon name="rotate-ccw" size={11} />
                SELF-CORRECTION PATTERN
              </span>
              — Orchestrator monitors score continuously.
              <br />
              If FeedbackAgent flags &lt;60%: reroute → SkillProfilerAgent →
              rewrite plan → reassess.
            </div>
          </div>

          {/* Right — stats column */}
          <div className="flex flex-col gap-3.5">
            {STATS.map((stat) => (
              <GlassCard key={stat.label} className="px-6 py-5 text-center">
                <div
                  className="font-display text-4xl font-extrabold leading-none"
                  style={{
                    color: stat.color,
                    textShadow: `0 0 24px ${stat.shadow}`,
                  }}
                >
                  {stat.value}
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                  {stat.label}
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
