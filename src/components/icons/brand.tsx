import { cn } from "@/lib/cn";

interface CertBridgeLogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizes = {
  sm: { hex: "h-7 w-7 text-[10px]", label: "text-[13px]", tag: "text-[7px]" },
  md: { hex: "h-8 w-8 text-[11px]", label: "text-[15px]", tag: "text-[8px]" },
  lg: { hex: "h-16 w-16 text-sm", label: "text-2xl", tag: "text-[9px]" },
};

/**
 * The hexagonal CB logomark used in the nav and hero.
 * Renders the hex + "CertBridge OS" wordmark.
 */
export function CertBridgeLogo({ size = "md", className }: CertBridgeLogoProps) {
  const s = sizes[size];

  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <div
        className={cn(
          s.hex,
          "flex shrink-0 items-center justify-center font-display font-extrabold text-bg",
          "shadow-[0_0_14px_rgba(27,153,139,0.5)]",
        )}
        style={{
          background: "linear-gradient(135deg, var(--theme-primary), var(--theme-glow))",
          clipPath:
            "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
        }}
      >
        CB
      </div>
      <div className="flex flex-col">
        <span className={cn("font-display font-extrabold tracking-wide", s.label)}>
          CertBridge <span className="text-glow">OS</span>
        </span>
        <span
          className={cn(
            "font-mono uppercase tracking-[0.12em] text-muted leading-none",
            s.tag,
          )}
        >
          AI Certification Orchestrator
        </span>
      </div>
    </div>
  );
}

/**
 * Just the hex mark, no text. For compact uses (favicon, mobile nav, etc.)
 */
export function CertBridgeMark({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex h-8 w-8 shrink-0 items-center justify-center",
        "font-display text-[11px] font-extrabold text-bg",
        "shadow-[0_0_14px_rgba(27,153,139,0.5)]",
        className,
      )}
      style={{
        background: "linear-gradient(135deg, var(--theme-primary), var(--theme-glow))",
        clipPath:
          "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
      }}
    >
      CB
    </div>
  );
}

/**
 * Small arrow connector used between pipeline steps.
 */
export function PipelineArrow({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 12"
      fill="none"
      className={cn("h-3 w-6 text-border", className)}
    >
      <path
        d="M0 6h20m0 0l-4-4m4 4l-4 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
