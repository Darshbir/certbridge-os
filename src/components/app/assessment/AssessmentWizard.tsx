"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useAppStore } from "@/lib/store";
import { CERTS } from "@/data/certs";
import { DOMAINS } from "@/data/domains";
import { GlassCard, Badge, Button } from "@/components/ui";
import { Icon } from "@/components/icons";
import { cn } from "@/lib/cn";
import { GenerationLog } from "./GenerationLog";

const STEPS = [
  { label: "Target Cert", icon: "target" as const },
  { label: "Level", icon: "bar-chart" as const },
  { label: "Weak Domains", icon: "zap" as const },
  { label: "Availability", icon: "calendar" as const },
];

const LEVELS = [
  { value: "beginner", title: "Just Starting", desc: "Little to no Azure experience" },
  { value: "intermediate", title: "Some Experience", desc: "Used Azure services before" },
  { value: "advanced", title: "Experienced", desc: "Work with Azure regularly" },
] as const;

const HOURS = ["5–8", "8–12", "12–20", "20+"] as const;

export function AssessmentWizard() {
  const router = useRouter();
  const step = useAppStore((s) => s.assessmentStep);
  const setStep = useAppStore((s) => s.setAssessmentStep);
  const form = useAppStore((s) => s.assessmentForm);
  const update = useAppStore((s) => s.updateAssessmentForm);
  const setPipeline = useAppStore((s) => s.setPipelineStep);

  const [generating, setGenerating] = useState(false);

  function canContinue() {
    if (step === 0) return form.cert !== "";
    if (step === 1) return form.level !== "";
    if (step === 2) return form.domains.length > 0;
    return form.hours !== "";
  }

  function handleGenerate() {
    setGenerating(true);
  }

  function handleGenerationDone() {
    setPipeline(2);
    router.push("/paths");
  }

  function toggleDomain(d: string) {
    const next = form.domains.includes(d)
      ? form.domains.filter((x) => x !== d)
      : [...form.domains, d];
    update({ domains: next });
  }

  return (
    <div className="mx-auto max-w-[700px]">
      {/* Header */}
      <div className="mb-7 flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="mb-2.5 font-mono text-[10px] uppercase tracking-wider text-muted">
            Step 01 · Skill Profiler Agent
          </p>
          <h2 className="font-display text-xl font-bold tracking-tight text-fg">
            Map Your <span className="text-glow">Starting Point</span>
          </h2>
          <p className="mt-1.5 text-sm text-muted">
            The Skill Profiler Agent analyzes your inputs to build a structured
            learner profile before routing to the pipeline.
          </p>
        </div>
        <Badge variant="teal" pulse>
          SkillProfilerAgent · Active
        </Badge>
      </div>

      {/* Tab bar */}
      <div className="mb-7 flex gap-0 border-b border-border/50">
        {STEPS.map((s, i) => {
          const done = i < step;
          const active = i === step;
          const reachable = i <= step;
          return (
            <button
              key={s.label}
              onClick={() => reachable && setStep(i)}
              className={cn(
                "-mb-px flex items-center gap-1.5 border-b-2 px-3.5 py-2.5",
                "font-mono text-[9px] uppercase tracking-[0.07em]",
                "transition-colors duration-200",
                active && "border-glow text-glow",
                done && "border-primary text-primary",
                !active && !done && "border-transparent text-muted",
                !reachable && "opacity-40",
              )}
              disabled={!reachable}
            >
              <span
                className={cn(
                  "flex h-[15px] w-[15px] items-center justify-center rounded-full border-[1.5px] text-[8px]",
                  active && "border-glow text-glow",
                  done && "border-primary text-primary",
                  !active && !done && "border-current",
                )}
              >
                {done ? <Icon name="check" size={9} strokeWidth={3} /> : i + 1}
              </span>
              <Icon name={s.icon} size={11} />
              {s.label}
            </button>
          );
        })}
      </div>

      {/* Step content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
        >
          {step === 0 && <CertStep value={form.cert} onChange={(c) => update({ cert: c })} />}
          {step === 1 && <LevelStep value={form.level} onChange={(l) => update({ level: l })} />}
          {step === 2 && <DomainStep selected={form.domains} onToggle={toggleDomain} />}
          {step === 3 && (
            <AvailabilityStep
              hours={form.hours}
              examDate={form.examDate}
              onHoursChange={(h) => update({ hours: h })}
              onDateChange={(d) => update({ examDate: d })}
            />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Bottom nav */}
      <div className="mt-7 flex items-center justify-between">
        {step > 0 ? (
          <Button variant="ghost" size="sm" onClick={() => setStep(step - 1)}>
            ← Back
          </Button>
        ) : (
          <div />
        )}
        {step < 3 ? (
          <Button size="sm" onClick={() => setStep(step + 1)} disabled={!canContinue()}>
            Continue →
          </Button>
        ) : (
          <Button size="sm" onClick={handleGenerate} disabled={!canContinue()}>
            Generate Learning Path →
          </Button>
        )}
      </div>

      {/* Generation overlay */}
      <AnimatePresence>
        {generating && <GenerationLog onComplete={handleGenerationDone} />}
      </AnimatePresence>
    </div>
  );
}

/* ── Step 0: Cert selection ──────────────────────────── */

function CertStep({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
      {CERTS.map((c) => {
        const selected = value === c.id;
        return (
          <GlassCard
            key={c.id}
            selected={selected}
            className="cursor-pointer px-3.5 py-3"
            onClick={() => onChange(c.id)}
            role="radio"
            aria-checked={selected}
            tabIndex={0}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onChange(c.id)}
          >
            <div className="flex items-center gap-2.5">
              <span
                className={cn(
                  "flex h-4 w-4 items-center justify-center rounded-full border-[1.5px]",
                  selected ? "border-glow bg-glow/20" : "border-border",
                )}
              >
                {selected && <span className="h-1.5 w-1.5 rounded-full bg-glow" />}
              </span>
              <span
                className={cn(
                  "font-mono text-[11px]",
                  selected ? "text-glow" : "text-muted",
                )}
              >
                {c.name}
              </span>
            </div>
          </GlassCard>
        );
      })}
    </div>
  );
}

/* ── Step 1: Level ───────────────────────────────────── */

function LevelStep({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex flex-col gap-2">
      {LEVELS.map((l) => {
        const selected = value === l.value;
        return (
          <GlassCard
            key={l.value}
            selected={selected}
            className="cursor-pointer px-5 py-4"
            onClick={() => onChange(l.value)}
            role="radio"
            aria-checked={selected}
            tabIndex={0}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onChange(l.value)}
          >
            <div className="flex items-center gap-4">
              <div
                className={cn(
                  "flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full border-2",
                  selected ? "border-glow" : "border-border",
                )}
              >
                <div
                  className={cn(
                    "h-3 w-3 rounded-full transition-colors",
                    selected ? "bg-glow" : "bg-transparent",
                  )}
                />
              </div>
              <div>
                <p className="text-sm font-medium text-fg">{l.title}</p>
                <p className="mt-0.5 font-mono text-[10px] text-muted">{l.desc}</p>
              </div>
            </div>
          </GlassCard>
        );
      })}
    </div>
  );
}

/* ── Step 2: Weak domains ────────────────────────────── */

function DomainStep({
  selected,
  onToggle,
}: {
  selected: string[];
  onToggle: (d: string) => void;
}) {
  return (
    <div>
      <p className="mb-3 font-mono text-[10px] uppercase tracking-wider text-muted">
        Select weak domains
      </p>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {DOMAINS.map((d) => {
          const on = selected.includes(d);
          return (
            <GlassCard
              key={d}
              selected={on}
              className="cursor-pointer px-3.5 py-3"
              onClick={() => onToggle(d)}
              role="checkbox"
              aria-checked={on}
              tabIndex={0}
              onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onToggle(d)}
            >
              <div className="flex items-center gap-2.5">
                <span
                  className={cn(
                    "flex h-4 w-4 items-center justify-center rounded-[2px] border-[1.5px]",
                    on ? "border-glow bg-glow/20" : "border-border",
                  )}
                >
                  {on && <Icon name="check" size={10} strokeWidth={3} className="text-glow" />}
                </span>
                <span className={cn("font-mono text-[11px]", on ? "text-glow" : "text-muted")}>
                  {d}
                </span>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
}

/* ── Step 3: Availability ────────────────────────────── */

function AvailabilityStep({
  hours,
  examDate,
  onHoursChange,
  onDateChange,
}: {
  hours: string;
  examDate: string;
  onHoursChange: (h: string) => void;
  onDateChange: (d: string) => void;
}) {
  return (
    <div className="flex flex-col gap-5">
      <div>
        <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-muted">
          Hours per week
        </p>
        <div className="flex flex-wrap gap-2">
          {HOURS.map((h) => (
            <Button
              key={h}
              variant={hours === h ? "primary" : "ghost"}
              size="sm"
              onClick={() => onHoursChange(h)}
            >
              {h} hrs/wk
            </Button>
          ))}
        </div>
      </div>
      <div>
        <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-muted">
          Exam target date
        </p>
        <input
          type="date"
          value={examDate}
          onChange={(e) => onDateChange(e.target.value)}
          className={cn(
            "max-w-[260px] rounded-sm border border-border bg-glass px-3 py-2",
            "font-mono text-sm text-fg",
            "focus:border-glow/50 focus:outline-none focus:ring-1 focus:ring-glow/30",
          )}
        />
      </div>
    </div>
  );
}
