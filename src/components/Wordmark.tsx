import Link from "next/link";
import { cn } from "@/lib/utils";

export function Wordmark({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-baseline font-display text-lg font-bold tracking-[-0.02em] text-ink transition-colors hover:text-action",
        className,
      )}
    >
      downv<span className="text-action">i</span>d
    </Link>
  );
}
