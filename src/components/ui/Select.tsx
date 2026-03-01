import { forwardRef, type SelectHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {}

/**
 * Glass-styled select dropdown.
 */
const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <select
        ref={ref}
        className={cn(
          "w-full rounded-sm border border-border/80 px-3.5 py-[11px]",
          "bg-bg/70 backdrop-blur-xl",
          "font-body text-sm text-text",
          "outline-none transition-[border-color,box-shadow] duration-200",
          "focus:border-glow/50",
          "focus:shadow-[0_0_0_3px_rgba(92,210,230,0.07),0_0_14px_rgba(92,210,230,0.09)]",
          // Style the dropdown arrow area
          "appearance-none bg-[length:16px_16px] bg-[right_12px_center] bg-no-repeat",
          `bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%239fd8d5' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")]`,
          className,
        )}
        {...props}
      >
        {children}
      </select>
    );
  },
);
Select.displayName = "Select";

export { Select };
