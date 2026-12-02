import { Skeleton } from "@/components/ui/Skeleton";

export function PrivacySkeleton() {
  return (
    <div
      className="w-full max-w-2xl mx-auto"
      aria-busy="true"
      aria-label="Loading privacy page"
    >
      <Skeleton className="h-6 w-24 rounded-md" />
      <Skeleton className="mt-8 h-12 w-40 rounded-lg" />

      <div className="mt-6 divide-y divide-line rounded-2xl border border-line bg-card px-5 shadow-[var(--shadow-deck)] sm:px-7">
        {[0, 1, 2].map((i) => (
          <div key={i} className="space-y-3 py-6">
            <Skeleton className="h-4 w-2/5 rounded-sm" />
            <div className="space-y-2">
              <Skeleton className="h-3 w-full rounded-sm" />
              <Skeleton className="h-3 w-full rounded-sm" />
              <Skeleton className="h-3 w-3/4 rounded-sm" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
