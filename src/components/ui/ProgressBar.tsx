"use client";

import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number;
  className?: string;
}

export function ProgressBar({ value, className }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <div
      className={cn(
        "h-2 w-full overflow-hidden rounded-full bg-paper-2",
        className,
      )}
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={cn(
          "h-full w-full origin-left rounded-full transition-transform duration-300 ease-out",
          clamped === 100 ? "bg-ok" : "bg-action",
        )}
        style={{ transform: `scaleX(${clamped / 100})` }}
      />
    </div>
  );
}
