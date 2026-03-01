"use client";

import { motion } from "framer-motion";
import { Icon, type IconName } from "@/components/icons";
import { GlassCard } from "@/components/ui";
import { cn } from "@/lib/cn";

interface Step {
  icon: IconName;
  number: string;
  title: string;
  description: string;
  tag: string;
  tagColor: string;
  tagBg: string;
  tagBorder: string;
}

const STEPS: Step[] = [
  {
    icon: "clipboard-list",
    number: "01",
    title: "Profile & Check",
    description:
      "SkillProfilerAgent builds your learner profile. EligibilityAgent verifies prerequisites via MCP.",
    tag: "2 agents",
    tagColor: "#1B998B",
    tagBg: "rgba(27,153,139,0.1)",
    tagBorder: "rgba(27,153,139,0.25)",
  },
  {
    icon: "map",
    number: "02",
    title: "Curate & Plan",
    description:
      "LearnPathRAG queries Microsoft Learn. StudyPlanAgent converts paths into a timed, milestoned schedule.",
    tag: "2 agents + MCP",
    tagColor: "#C084FC",
    tagBg: "rgba(192,132,252,0.1)",
    tagBorder: "rgba(192,132,252,0.25)",
  },
  {
    icon: "file-edit",
    number: "03",
    title: "Assess & Evaluate",
    description:
      "AssessmentAgent generates targeted questions. FeedbackAgent identifies gaps and scores domain readiness.",
    tag: "2 agents",
    tagColor: "#F4A261",
    tagBg: "rgba(244,162,97,0.1)",
    tagBorder: "rgba(244,162,97,0.25)",
  },
  {
    icon: "trophy",
    number: "04",
    title: "Certify or Loop",
    description:
      "Pass → CertificationAgent schedules your exam. Fail → Orchestrator reroutes back to profiling for adaptive revision.",
    tag: "Reflection loop",
    tagColor: "#5CD2E6",
    tagBg: "rgba(92,210,230,0.08)",
    tagBorder: "rgba(92,210,230,0.22)",
  },
];

const stepVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

export function HowItWorks() {
  return (
    <section
      id="how"
      className={cn(
        "border-y border-border/30 py-20",
        "bg-gradient-to-b from-transparent via-surface/30 to-transparent",
      )}
    >
      <div className="mx-auto max-w-[1200px] px-6 sm:px-12">
        {/* Section header */}
        <div className="mb-1.5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-glow">
          <Icon name="diamond" size={10} className="text-muted" />
          Process
        </div>
        <h2 className="mb-2.5 font-display text-[clamp(28px,3.5vw,42px)] font-extrabold">
          How <span className="text-glow">It Works</span>
        </h2>
        <p className="mb-14 max-w-[480px] text-[15px] font-light leading-relaxed text-muted">
          A structured 4-step process powered by agent reasoning, tool calling,
          and adaptive feedback loops.
        </p>

        {/* Steps grid */}
        <div className="grid grid-cols-1 gap-0 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.number}
              variants={stepVariant}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              transition={{ delay: i * 0.12 }}
              className="relative"
            >
              {/* Vertical divider between steps (desktop) */}
              {i < STEPS.length - 1 && (
                <div className="absolute right-0 top-6 hidden h-10 w-px bg-border/60 lg:block" />
              )}

              <GlassCard className="h-full px-5 py-6">
                {/* Icon */}
                <div className="mb-3 text-xl">
                  <Icon name={step.icon} size={20} className="text-muted" />
                </div>

                {/* Number circle */}
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full border-[1.5px] border-glow/30 bg-glow/[0.05] font-mono text-sm text-glow">
                  {step.number}
                </div>

                {/* Title */}
                <h3 className="mb-2 font-display text-[15px] font-bold">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-[13px] font-light leading-relaxed text-muted">
                  {step.description}
                </p>

                {/* Tag */}
                <span
                  className="mt-2.5 inline-block rounded-[1px] px-2 py-0.5 font-mono text-[9px] tracking-[0.06em]"
                  style={{
                    color: step.tagColor,
                    background: step.tagBg,
                    border: `1px solid ${step.tagBorder}`,
                  }}
                >
                  {step.tag}
                </span>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
