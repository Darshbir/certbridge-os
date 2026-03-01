import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/cn";
import type { HTMLAttributes } from "react";

const badgeVariants = cva(
  [
    "inline-flex items-center gap-1.5",
    "font-mono text-[9px] uppercase tracking-[0.08em]",
    "rounded-sm px-2.5 py-1",
  ].join(" "),
  {
    variants: {
      variant: {
        teal: "text-primary bg-primary/10 border border-primary/25",
        cyan: "text-glow bg-glow/[0.09] border border-glow/[0.24]",
        amber: "text-amber bg-amber/[0.09] border border-amber/[0.24]",
        purple: "text-purple bg-purple/[0.09] border border-purple/[0.24]",
        danger: "text-danger bg-danger/[0.09] border border-danger/[0.28]",
      },
    },
    defaultVariants: {
      variant: "teal",
    },
  },
);

interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  /** Show a pulsing dot before the label */
  pulse?: boolean;
}

export function Badge({ className, variant, pulse, children, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props}>
      {pulse && (
        <span
          aria-hidden
          className="h-[5px] w-[5px] rounded-full bg-current animate-pulse-dot"
        />
      )}
      {children}
    </span>
  );
}
