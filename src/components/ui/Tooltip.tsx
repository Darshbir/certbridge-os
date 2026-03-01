"use client";

import {
  useState,
  useRef,
  useCallback,
  type ReactNode,
  type HTMLAttributes,
} from "react";
import { cn } from "@/lib/cn";

interface TooltipProps extends Omit<HTMLAttributes<HTMLDivElement>, "content"> {
  content: ReactNode;
  /** Placement relative to the trigger */
  side?: "top" | "bottom";
  /** Delay before showing (ms) */
  delay?: number;
}

/**
 * Lightweight tooltip for explainability cards ("why this resource?"), etc.
 * No external dep — just CSS + a hover timer.
 */
export function Tooltip({
  content,
  side = "top",
  delay = 200,
  children,
  className,
  ...props
}: TooltipProps) {
  const [open, setOpen] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  const show = useCallback(() => {
    timerRef.current = setTimeout(() => setOpen(true), delay);
  }, [delay]);

  const hide = useCallback(() => {
    clearTimeout(timerRef.current);
    setOpen(false);
  }, []);

  return (
    <div
      className={cn("relative inline-flex", className)}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
      {...props}
    >
      {children}

      {open && (
        <div
          role="tooltip"
          className={cn(
            "absolute z-50 max-w-xs px-3 py-2",
            "rounded-sm border border-glass-border bg-card",
            "font-body text-xs text-muted shadow-lg",
            "animate-fade-in",
            // Positioning
            side === "top" && "bottom-full left-1/2 mb-2 -translate-x-1/2",
            side === "bottom" && "top-full left-1/2 mt-2 -translate-x-1/2",
          )}
        >
          {content}
        </div>
      )}
    </div>
  );
}
