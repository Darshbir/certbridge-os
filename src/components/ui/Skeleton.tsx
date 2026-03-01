import { cn } from "@/lib/cn";

interface SkeletonProps {
  className?: string;
}

/**
 * Animated loading skeleton. Apply width/height via className.
 *
 * ```tsx
 * <Skeleton className="h-4 w-32" />       // text line
 * <Skeleton className="h-24 w-full" />     // card
 * ```
 */
export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-sm bg-border/40",
        className,
      )}
    />
  );
}

/**
 * Pre-composed skeleton for a glass card slot (agent card, path card, etc.)
 */
export function CardSkeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "rounded-[3px] border border-glass-border bg-glass p-5",
        className,
      )}
    >
      <div className="flex items-center gap-3 mb-4">
        <Skeleton className="h-8 w-8 rounded" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-3 w-28" />
          <Skeleton className="h-2 w-44" />
        </div>
      </div>
      <div className="space-y-2">
        <Skeleton className="h-2 w-full" />
        <Skeleton className="h-2 w-3/4" />
      </div>
    </div>
  );
}
