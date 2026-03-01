"use client";

import {
  forwardRef,
  useCallback,
  useRef,
  type HTMLAttributes,
  type MouseEvent,
} from "react";
import { cn } from "@/lib/cn";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  /** Highlight border in cyan when selected */
  selected?: boolean;
  /** Enable a subtle 3-D tilt following the cursor */
  tilt?: boolean;
  /** Turn off the shimmer sweep on hover */
  noShimmer?: boolean;
}

/**
 * Glass-morphism card matching the original `.gc` class.
 *
 * Features:
 * - backdrop-filter blur + saturation
 * - shimmer sweep on hover (CSS ::before, done here with a span)
 * - optional selected glow
 * - optional 3-D tilt on mousemove
 */
const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, selected, tilt, noShimmer, children, onMouseMove, onMouseLeave, ...props }, ref) => {
    const innerRef = useRef<HTMLDivElement | null>(null);

    const handleMouseMove = useCallback(
      (e: MouseEvent<HTMLDivElement>) => {
        onMouseMove?.(e);
        if (!tilt) return;
        const el = innerRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        el.style.transform = `perspective(700px) rotateY(${x * 6}deg) rotateX(${-y * 4}deg) translateY(-2px)`;
      },
      [tilt, onMouseMove],
    );

    const handleMouseLeave = useCallback(
      (e: MouseEvent<HTMLDivElement>) => {
        onMouseLeave?.(e);
        if (!tilt) return;
        const el = innerRef.current;
        if (el) el.style.transform = "";
      },
      [tilt, onMouseLeave],
    );

    return (
      <div
        ref={(node) => {
          innerRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={cn(
          // Base glass styles
          "glass-card group relative overflow-hidden rounded-[3px]",
          "bg-glass backdrop-blur-[22px] backdrop-saturate-[170%]",
          "border border-glass-border",
          "shadow-[var(--gc-shadow)]",
          "transition-[border-color,box-shadow,transform] duration-[280ms]",
          // Hover
          "hover:border-glow/25",
          "hover:shadow-[var(--gc-shadow-hover)]",
          "hover:-translate-y-0.5",
          // Selected
          selected && [
            "border-glow/40",
          ],
          className,
        )}
        {...props}
      >
        {/* Shimmer sweep */}
        {!noShimmer && (
          <span
            aria-hidden
            className={cn(
              "pointer-events-none absolute top-0 -left-[80%] h-full w-[60%]",
              "bg-gradient-to-r from-transparent via-glow/[0.035] to-transparent",
              "transition-[left] duration-[550ms] ease-out",
              "group-hover:left-[130%]",
            )}
          />
        )}
        {children}
      </div>
    );
  },
);
GlassCard.displayName = "GlassCard";

export { GlassCard };
