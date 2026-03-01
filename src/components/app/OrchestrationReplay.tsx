"use client";

import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GlassCard, Badge, Button } from "@/components/ui";
import { Icon } from "@/components/icons";
import { cn } from "@/lib/cn";
import { api } from "@/lib/api-client";
import type { OrchestrationLogEntry } from "@/types";

const STATUS_DOT: Record<OrchestrationLogEntry["status"], string> = {
  info: "bg-glow",
  success: "bg-primary",
  warn: "bg-amber",
  error: "bg-danger",
};

const STATUS_TEXT: Record<OrchestrationLogEntry["status"], string> = {
  info: "text-glow",
  success: "text-primary",
  warn: "text-amber",
  error: "text-danger",
};

/**
 * "Replay Orchestration" panel for the dashboard.
 * Fetches the demo trace from `/api/orchestrator/trace` and steps
 * through entries on a timer so judges can watch the pipeline unfold.
 */
export function OrchestrationReplay() {
  const [entries, setEntries] = useState<OrchestrationLogEntry[]>([]);
  const [visibleCount, setVisibleCount] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const fetchTrace = useCallback(async () => {
    try {
      const res = await api.orchestrator.trace();
      setEntries(res.entries);
      setLoaded(true);
    } catch {
      // If API not available, use empty
      setLoaded(true);
    }
  }, []);

  // auto-fetch on mount
  useEffect(() => {
    fetchTrace();
  }, [fetchTrace]);

  // step through entries when playing
  useEffect(() => {
    if (!playing || visibleCount >= entries.length) {
      if (visibleCount >= entries.length && playing) setPlaying(false);
      return;
    }
    const timer = setTimeout(
      () => setVisibleCount((c) => c + 1),
      visibleCount === 0 ? 200 : 450,
    );
    return () => clearTimeout(timer);
  }, [playing, visibleCount, entries.length]);

  function handlePlay() {
    setVisibleCount(0);
    setPlaying(true);
  }

  function handleReset() {
    setPlaying(false);
    setVisibleCount(0);
  }

  if (!loaded) return null;
  if (entries.length === 0) return null;

  const done = visibleCount >= entries.length;

  return (
    <GlassCard className="overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border/50 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <Icon name="rotate-ccw" size={13} className="text-glow" />
          <span className="font-mono text-[9px] uppercase tracking-wider text-muted">
            Orchestration Replay
          </span>
          {playing && (
            <Badge variant="teal" pulse>
              Replaying
            </Badge>
          )}
          {done && !playing && (
            <Badge variant="teal">Complete</Badge>
          )}
        </div>
        <div className="flex items-center gap-2">
          {!playing && (
            <Button variant="ghost" size="sm" onClick={handlePlay}>
              {done ? "Replay" : "Play"}
            </Button>
          )}
          {(playing || done) && (
            <Button variant="ghost" size="sm" onClick={handleReset}>
              Reset
            </Button>
          )}
        </div>
      </div>

      {/* Timeline */}
      <div className="max-h-[400px] overflow-y-auto px-1 py-1">
        <AnimatePresence>
          {entries.slice(0, visibleCount).map((entry, i) => {
            const ts = new Date(entry.timestamp);
            const timeStr = ts.toLocaleTimeString("en-US", {
              hour12: false,
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
            });

            return (
              <motion.div
                key={`${entry.agent}-${i}`}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2 }}
                className={cn(
                  "flex items-start gap-2 px-3 py-[7px] font-mono text-[10px]",
                  i === visibleCount - 1 && playing && "bg-glow/[0.04]",
                )}
              >
                <span className="min-w-[55px] shrink-0 text-[9px] text-muted/50">
                  {timeStr}
                </span>
                <span
                  className={cn(
                    "mt-[3px] h-1.5 w-1.5 shrink-0 rounded-full",
                    STATUS_DOT[entry.status],
                  )}
                />
                <span className={cn("min-w-[110px] shrink-0", STATUS_TEXT[entry.status])}>
                  [{entry.agent}]
                </span>
                <span className="flex-1 text-muted">{entry.message}</span>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {/* Placeholder for remaining entries */}
        {playing &&
          visibleCount < entries.length &&
          entries.slice(visibleCount, visibleCount + 2).map((entry, i) => (
            <div
              key={`placeholder-${i}`}
              className="flex items-center gap-2 px-3 py-[7px] opacity-20"
            >
              <span className="min-w-[55px] font-mono text-[9px] text-muted">
                --:--:--
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-border" />
              <span className="font-mono text-[10px] text-muted">[{entry.agent}]</span>
              <span className="text-[10px] text-muted/40">pending…</span>
            </div>
          ))}
      </div>

      {/* Progress footer */}
      {(playing || done) && (
        <div className="border-t border-border/40 px-4 py-2 text-center">
          <span className="font-mono text-[9px] text-muted">
            {visibleCount} / {entries.length} steps
          </span>
        </div>
      )}
    </GlassCard>
  );
}
