"use client";

import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "@/lib/cn";

const buttonVariants = cva(
  [
    "relative inline-flex items-center justify-center gap-2 overflow-hidden",
    "font-mono text-[11px] uppercase tracking-[0.07em]",
    "transition-transform duration-150 ease-out",
    "disabled:pointer-events-none disabled:opacity-40",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-glow/50 focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
    // Subtle scale on hover
    "hover:scale-[1.02] active:scale-[0.98]",
  ].join(" "),
  {
    variants: {
      variant: {
        primary: [
          "text-text",
          "shadow-[0_0_22px_rgba(27,153,139,0.32),0_4px_12px_rgba(0,0,0,0.4)]",
          "hover:shadow-[0_0_34px_rgba(92,210,230,0.38),0_4px_16px_rgba(0,0,0,0.4)]",
        ].join(" "),
        ghost: [
          "text-muted backdrop-blur-xl",
          "border border-border",
          "hover:border-glow/50 hover:text-glow",
        ].join(" "),
        danger: [
          "text-white",
          "bg-danger/90 hover:bg-danger",
          "shadow-[0_0_18px_rgba(230,57,70,0.3)]",
        ].join(" "),
      },
      size: {
        sm: "px-4 py-1.5 text-[10px]",
        md: "px-7 py-3",
        lg: "px-9 py-3.5 text-xs",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

/**
 * Design-system button. Three variants:
 * - `primary` — gradient background with angled clip-path
 * - `ghost` — glass border, transparent fill
 * - `danger` — red, for destructive actions
 */
const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, children, ...props }, ref) => {
    const isPrimary = variant === "primary" || variant === undefined;
    const isGhost = variant === "ghost";
    const Comp = asChild ? Slot : "button";

    if (asChild) {
      return (
        <Comp
          ref={ref}
          className={cn(buttonVariants({ variant, size }), className)}
          style={{
            ...(isPrimary
              ? {
                  background:
                    "linear-gradient(135deg, var(--theme-primary), var(--theme-primary-hover))",
                  clipPath:
                    "polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)",
                }
              : {}),
            ...(isGhost
              ? {
                  background: "var(--theme-glass)",
                  clipPath:
                    "polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)",
                }
              : {}),
          }}
          {...props as any}
        >
          {children}
        </Comp>
      );
    }

    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        style={{
          ...(isPrimary
            ? {
                background:
                  "linear-gradient(135deg, var(--theme-primary), var(--theme-primary-hover))",
                clipPath:
                  "polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)",
              }
            : {}),
          ...(isGhost
            ? {
                background: "var(--theme-glass)",
                clipPath:
                  "polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)",
              }
            : {}),
        }}
        {...props as any}
      >
        {/* Light sweep on hover */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.07] to-transparent opacity-0 transition-opacity duration-200 hover:opacity-100 group-hover:opacity-100"
        />
        {children}
      </Comp>
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
