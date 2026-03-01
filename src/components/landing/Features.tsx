"use client";

import { motion } from "framer-motion";
import { Icon, type IconName } from "@/components/icons";
import { GlassCard } from "@/components/ui";
import { cn } from "@/lib/cn";

interface Feature {
  icon: IconName;
  iconBg: string;
  iconColor: string;
  number: string;
  label: string;
  title: string;
  description: string;
  cta: string;
  floatDuration: number;
  floatDelay: number;
}

const FEATURES: Feature[] = [
  {
    icon: "brain",
    iconBg: "rgba(27,153,139,0.14)",
    iconColor: "#1B998B",
    number: "01",
    label: "SKILL PROFILER",
    title: "Knowledge Mapping",
    description:
      "Assess your current level, identify weak domains, extract learning goals, and set your target certification — all in one structured intake.",
    cta: "Start Assessment ›",
    floatDuration: 2.2,
    floatDelay: 0,
  },
  {
    icon: "search",
    iconBg: "rgba(192,132,252,0.12)",
    iconColor: "#C084FC",
    number: "02",
    label: "LEARN PATH RAG",
    title: "Curated Learning Paths",
    description:
      'Vector search over Microsoft Learn syllabus via MCP. Paths ranked by relevance with full explainability — "Matched because AZ-204 requires Azure Functions."',
    cta: "See Paths ›",
    floatDuration: 2.6,
    floatDelay: 0.3,
  },
  {
    icon: "calendar",
    iconBg: "rgba(244,162,97,0.12)",
    iconColor: "#F4A261",
    number: "03",
    label: "STUDY PLANNER",
    title: "Adaptive Study Plan",
    description:
      "Weekly sessions with milestones, hour allocations, and automated email reminders — dynamically rewritten when you need more reinforcement on a domain.",
    cta: "View Plan ›",
    floatDuration: 2.4,
    floatDelay: 0.6,
  },
  {
    icon: "refresh-cw",
    iconBg: "rgba(92,210,230,0.10)",
    iconColor: "#5CD2E6",
    number: "04",
    label: "FEEDBACK LOOP",
    title: "Performance Feedback",
    description:
      "After each practice test, the Assessment Agent identifies knowledge gaps and the Orchestrator self-corrects — routing you back or pushing you forward.",
    cta: "Take Assessment ›",
    floatDuration: 2.8,
    floatDelay: 0.9,
  },
];

const cardVariant = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

export function Features() {
  return (
    <section id="features" className="mx-auto max-w-[1200px] px-6 py-24 sm:px-12">
      {/* Section header */}
      <div className="mb-1.5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-glow">
        <Icon name="diamond" size={10} className="text-muted" />
        What It Does
      </div>
      <h2 className="mb-2.5 font-display text-[clamp(28px,3.5vw,42px)] font-extrabold">
        Built Around <span className="text-glow">Your Readiness</span>
      </h2>
      <p className="mb-14 max-w-[480px] text-[15px] font-light leading-relaxed text-muted">
        Six specialized agents collaborate to take you from raw ambition to
        exam-day confidence — automatically adapting when you need more
        reinforcement.
      </p>

      {/* Feature grid */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
        {FEATURES.map((feat, i) => (
          <motion.div
            key={feat.number}
            variants={cardVariant}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            transition={{ delay: i * 0.1 }}
          >
            <GlassCard className="group h-full p-6" tilt>
              {/* Icon */}
              <div
                className="mb-5 flex h-12 w-12 items-center justify-center rounded-lg"
                style={{
                  background: feat.iconBg,
                  color: feat.iconColor,
                  animation: `float ${feat.floatDuration}s ease-in-out infinite ${feat.floatDelay}s`,
                }}
              >
                <Icon name={feat.icon} size={22} />
              </div>

              {/* Label */}
              <div className="mb-2 font-mono text-[9px] tracking-[0.1em] text-muted">
                {feat.number} · {feat.label}
              </div>

              {/* Title */}
              <h3 className="mb-2 font-display text-base font-bold">{feat.title}</h3>

              {/* Description */}
              <p className="text-[13px] font-light leading-relaxed text-muted">
                {feat.description}
              </p>

              {/* Link */}
              <span className="mt-3.5 inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.07em] text-glow opacity-70 transition-opacity group-hover:opacity-100">
                {feat.cta}
              </span>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
