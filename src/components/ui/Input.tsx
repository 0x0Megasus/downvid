"use client";

import { cn } from "@/lib/utils";
import type { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  invalid?: boolean;
}

export function Input({ className, error, invalid, id, ...props }: InputProps) {
  const bad = invalid || !!error;
  const errorId = id ? `${id}-error` : undefined;

  return (
    <div className="w-full">
      <input
        id={id}
        aria-invalid={bad || undefined}
        aria-describedby={error && errorId ? errorId : undefined}
        className={cn(
          "min-h-12 w-full rounded-lg border border-line bg-card px-3.5 py-3 text-base text-ink placeholder:text-ink-soft/60",
          "transition-colors duration-150 hover:border-ink-soft/70 focus:border-ink-soft",
          "focus-visible:outline-none focus-visible:border-ink focus-visible:shadow-[0_0_0_3px_var(--c-focus-halo)]",
          bad && "border-danger",
          className,
        )}
        {...props}
      />
      {error && (
        <p id={errorId} role="alert" className="mt-2 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
