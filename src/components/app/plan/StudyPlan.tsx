"use client";

import { useRouter } from "next/navigation";
import { useAppStore } from "@/lib/store";
import { WEEKS } from "@/data/weeks";
import { GlassCard, Badge, Button } from "@/components/ui";
import { Icon } from "@/components/icons";
import { cn } from "@/lib/cn";

const STATS = [
  { value: "46", label: "Total Hours", color: "#F4A261" },
  { value: "4", label: "Weeks", color: "#5CD2E6" },
  { value: "12", label: "Sessions", color: "#C084FC" },
  { value: "4", label: "Milestones", color: "#1B998B" },
] as const;

export function StudyPlan() {
  const router = useRouter();
  const expandedWeek = useAppStore((s) => s.expandedWeek);
  const setExpandedWeek = useAppStore((s) => s.setExpandedWeek);
  const setPipeline = useAppStore((s) => s.setPipelineStep);

  function handleStartQuiz() {
    setPipeline(4);
    router.push("/quiz");
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="mb-2.5 font-mono text-[10px] uppercase tracking-wider text-muted">
            Step 04 · Study Plan Agent
          </p>
          <h2 className="font-display text-xl font-bold tracking-tight text-fg">
            Your <span className="text-amber">4-Week Plan</span>
          </h2>
          <p className="mt-1.5 text-sm text-muted">
            Decomposed into timed sessions, milestones, and email reminders dispatched
            via the Notification Agent.
          </p>
        </div>
        <Badge variant="amber" pulse>
          StudyPlanAgent · Generated
        </Badge>
      </div>

      {/* Stats row */}
      <div className="mb-6 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {STATS.map((s) => (
          <GlassCard key={s.label} className="px-4 py-4 text-center">
            <p
              className="font-display text-2xl font-extrabold"
              style={{ color: s.color, textShadow: `0 0 20px ${s.color}` }}
            >
              {s.value}
            </p>
            <p className="mt-0.5 font-mono text-[9px] uppercase tracking-wider text-muted">
              {s.label}
            </p>
          </GlassCard>
        ))}
      </div>

      {/* Week timeline */}
      <WeekTimeline
        weeks={WEEKS}
        expandedWeek={expandedWeek}
        onToggle={(i) => setExpandedWeek(expandedWeek === i ? -1 : i)}
      />

      {/* CTA */}
      <div className="mt-3 flex justify-end">
        <Button size="sm" onClick={handleStartQuiz}>
          Start Assessment →
        </Button>
      </div>
    </div>
  );
}

/* ── Week timeline ───────────────────────────────────── */

import type { StudyWeek } from "@/types";

function WeekTimeline({
  weeks,
  expandedWeek,
  onToggle,
}: {
  weeks: StudyWeek[];
  expandedWeek: number;
  onToggle: (i: number) => void;
}) {
  return (
    <div>
      {weeks.map((w, i) => {
        const isOpen = expandedWeek === i;
        const isLast = i === weeks.length - 1;
        return (
          <div key={w.title} className="flex gap-0">
            {/* Dot + connecting line */}
            <div className="flex w-[50px] shrink-0 flex-col items-center">
              <button
                onClick={() => onToggle(i)}
                className={cn(
                  "flex h-[34px] w-[34px] items-center justify-center rounded-full border-[1.5px]",
                  "font-mono text-[10px] font-bold transition-all",
                  isOpen
                    ? "border-glow text-glow shadow-[0_0_14px_rgba(92,210,230,0.28)]"
                    : "border-border text-muted hover:border-primary hover:text-primary",
                )}
              >
                W{i + 1}
              </button>
              {!isLast && (
                <div className="w-[2px] flex-1 bg-border/40" style={{ minHeight: 14 }} />
              )}
            </div>

            {/* Content */}
            <div
              className={cn("flex-1 pb-5 pl-4 pt-2", isLast && "pb-1")}
            >
              <button
                onClick={() => onToggle(i)}
                className="flex w-full items-center gap-2.5 text-left"
              >
                <span className="font-display text-[15px] font-bold text-fg">
                  {w.title}
                </span>
                <span className="font-mono text-[10px] text-muted">{w.hours}h</span>
                <span className="ml-auto flex items-center gap-1.5">
                  <Badge variant="amber">
                    <Icon name="flag" size={9} />
                    {w.milestone}
                  </Badge>
                </span>
              </button>

              {isOpen && (
                <div className="mt-2.5 flex flex-col gap-1.5">
                  {w.sessions.map((s, j) => (
                    <GlassCard key={s} className="flex items-center gap-2.5 px-3.5 py-2.5">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
                      <span className="flex-1 text-[13px] text-fg">{s}</span>
                      <span className="font-mono text-[9px] text-muted">
                        Day {j * 2 + 1}–{j * 2 + 2}
                      </span>
                    </GlassCard>
                  ))}

                  {/* Notification agent */}
                  <div className="mt-1 rounded-sm border border-amber/20 bg-amber/[0.07] px-3 py-2 font-mono text-[9px] text-amber">
                    <Icon name="mail" size={11} className="mr-1 inline-block align-[-2px]" />
                    NotificationAgent: Reminders scheduled for Days 1, 4, 7
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
