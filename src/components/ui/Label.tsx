import { cn } from "@/lib/cn";
import { Diamond } from "lucide-react";
import type { HTMLAttributes } from "react";

interface MicroLabelProps extends HTMLAttributes<HTMLSpanElement> {
  /** Hide the diamond prefix icon */
  noIcon?: boolean;
}

/**
 * Monospace uppercase micro-label used for section/step headers.
 * Renders a small diamond icon prefix by default (replaces the ◈ from the scaffold).
 */
export function MicroLabel({ className, noIcon, children, ...props }: MicroLabelProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2",
        "font-mono text-[10px] uppercase tracking-[0.14em] text-glow",
        className,
      )}
      {...props}
    >
      {!noIcon && <Diamond size={10} className="text-muted" />}
      {children}
    </span>
  );
}
