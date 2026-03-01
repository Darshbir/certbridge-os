"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useAppStore } from "@/lib/store";
import { PATHS } from "@/data/paths";
import { GlassCard, Badge, Button } from "@/components/ui";
import { Icon, type IconName } from "@/components/icons";
import { cn } from "@/lib/cn";

export function PathList() {
  const router = useRouter();
  const selectedPaths = useAppStore((s) => s.selectedPaths);
  const togglePath = useAppStore((s) => s.togglePath);
  const setPipeline = useAppStore((s) => s.setPipelineStep);

  function handleBuildPlan() {
    setPipeline(3);
    router.push("/plan");
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="mb-2.5 font-mono text-[10px] uppercase tracking-wider text-muted">
            Step 03 · LearnPath RAG Agent
          </p>
          <h2 className="font-display text-xl font-bold tracking-tight text-fg">
            Curated <span className="text-purple">Learning Paths</span>
          </h2>
          <p className="mt-1.5 text-sm text-muted">
            RAG Agent queried Microsoft Learn via MCP · Vector similarity + syllabus overlap scoring
          </p>
        </div>
        <Badge variant="purple" pulse>
          LearnPathRAGAgent · MCP Active
        </Badge>
      </div>

      {/* MCP status bar */}
      <GlassCard className="mb-5 flex items-center gap-2.5 px-3.5 py-2.5">
        <span className="h-[7px] w-[7px] rounded-full bg-primary animate-pulse-dot" />
        <span className="font-mono text-[10px] text-muted">MCP SERVER:</span>
        <span className="font-mono text-[10px] text-glow">
          microsoft.learn.mcp · CONNECTED
        </span>
        <span className="ml-auto hidden font-mono text-[9px] text-muted sm:inline">
          Queried 847 modules · {PATHS.length} ranked results
        </span>
      </GlassCard>

      {/* Path cards */}
      <div className="mb-6 flex flex-col gap-2.5">
        {PATHS.map((p, i) => {
          const selected = selectedPaths.includes(i);
          return (
            <GlassCard
              key={p.title}
              selected={selected}
              className="cursor-pointer px-5 py-5"
              onClick={() => togglePath(i)}
              role="checkbox"
              aria-checked={selected}
              tabIndex={0}
              onKeyDown={(e) =>
                (e.key === "Enter" || e.key === " ") && togglePath(i)
              }
            >
              <div className="flex items-start gap-3.5">
                {/* Floating icon */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{
                    duration: 1.5 + i * 0.3,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="mt-0.5"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-card/60">
                    <Icon
                      name={p.icon as IconName}
                      size={22}
                      className="text-glow"
                    />
                  </div>
                </motion.div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="mb-1.5 flex flex-wrap items-center gap-2">
                    <span className="font-display text-[15px] font-bold text-fg">
                      {p.title}
                    </span>
                    <Badge variant="purple">{p.matchScore}% MATCH</Badge>
                    <Badge variant="teal">{p.level}</Badge>
                  </div>

                  <div className="mb-1.5 flex flex-wrap gap-1.5">
                    {p.topics.map((t) => (
                      <span
                        key={t}
                        className="rounded-[1px] border border-border/50 bg-surface/60 px-2 py-0.5 font-mono text-[9px] text-muted"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <p className="font-mono text-[10px] text-muted">
                    {p.modules} modules · {p.hours}h · Matched because AZ-204
                    requires {p.topics[0]}
                  </p>
                </div>

                {/* Toggle */}
                <div
                  className={cn(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 transition-all",
                    selected
                      ? "border-glow text-glow"
                      : "border-border text-muted",
                  )}
                >
                  {selected ? (
                    <Icon name="check" size={15} strokeWidth={2.5} />
                  ) : (
                    <span className="text-[15px] leading-none">+</span>
                  )}
                </div>
              </div>
            </GlassCard>
          );
        })}
      </div>

      {/* Build plan button */}
      <div className="flex justify-end">
        <Button
          size="sm"
          onClick={handleBuildPlan}
          disabled={selectedPaths.length === 0}
        >
          Build Study Plan ({selectedPaths.length} paths) →
        </Button>
      </div>
    </div>
  );
}
