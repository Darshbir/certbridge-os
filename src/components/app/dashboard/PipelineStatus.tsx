"use client";

import { useAppStore } from "@/lib/store";
import { AGENTS } from "@/data/agents";
import { GlassCard } from "@/components/ui";
import { Icon, type IconName } from "@/components/icons";
import { cn } from "@/lib/cn";

export function PipelineStatus() {
  const pipelineStep = useAppStore((s) => s.pipelineStep);

  return (
    <GlassCard className="px-5 py-5">
      <p className="mb-4 font-mono text-[9px] uppercase tracking-widest text-muted">
        Pipeline Status
      </p>
      <div>
        {AGENTS.map((a, i) => {
          const done = i <= pipelineStep;
          const isLast = i === AGENTS.length - 1;
          return (
            <div
              key={a.id}
              className={cn(
                "flex items-center gap-2.5 py-2.5",
                !isLast && "border-b border-border/30",
              )}
            >
              <div
                className={cn(
                  "flex h-7 w-7 items-center justify-center rounded-[4px] border",
                  done
                    ? "border-opacity-30 bg-opacity-10"
                    : "border-border/55 bg-bg/50",
                )}
                style={
                  done
                    ? {
                        background: `${a.color}18`,
                        borderColor: `${a.color}44`,
                      }
                    : undefined
                }
              >
                <Icon
                  name={a.icon as IconName}
                  size={14}
                  style={{ color: done ? a.color : undefined }}
                  className={cn(!done && "text-muted/60")}
                />
              </div>
              <span
                className={cn(
                  "flex-1 font-mono text-[10px]",
                  done ? "text-fg" : "text-muted",
                )}
              >
                {a.name}
              </span>
              <span
                className={cn(
                  "font-mono text-[9px] tracking-wider",
                  done ? "text-primary" : "text-muted",
                )}
              >
                {done ? "COMPLETE" : "WAITING"}
              </span>
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
}
