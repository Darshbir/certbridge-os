import { forwardRef, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {}

/**
 * Glass-styled text input matching the scaffold's input aesthetic.
 */
const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", ...props }, ref) => {
    return (
      <input
        ref={ref}
        type={type}
        className={cn(
          "w-full rounded-sm border border-border/80 px-3.5 py-[11px]",
          "bg-bg/70 backdrop-blur-xl",
          "font-body text-sm text-text",
          "outline-none transition-[border-color,box-shadow] duration-200",
          "placeholder:text-muted/50",
          "focus:border-glow/50",
          "focus:shadow-[0_0_0_3px_rgba(92,210,230,0.07),0_0_14px_rgba(92,210,230,0.09)]",
          className,
        )}
        {...props}
      />
    );
  },
);
Input.displayName = "Input";

export { Input };
