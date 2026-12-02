import { Skeleton } from "@/components/ui/Skeleton";

/**
 * Mirror of the downloader shell: wordmark, display headline, copy,
 * the numbered steps, and the deck with its cat and form.
 */
export function HomeSkeleton() {
  return (
    <div
      className="w-full max-w-5xl mx-auto"
      aria-busy="true"
      aria-label="Loading"
    >
      <div className="flex items-center justify-between gap-4">
        <Skeleton className="h-6 w-24 rounded-md" />
        <Skeleton className="h-4 w-40 rounded-md" />
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:mt-16 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-14">
        <div className="min-w-0">
          <Skeleton className="h-12 w-full rounded-lg sm:h-16" />
          <Skeleton className="mt-2 h-12 w-2/3 rounded-lg sm:h-16" />
          <Skeleton className="mt-4 h-4 w-full rounded-md" />
          <Skeleton className="mt-2 h-4 w-3/4 rounded-md" />
          <div className="mt-8 hidden space-y-3 lg:block">
            {[0, 1, 2].map((i) => (
              <div key={i} className="flex items-center gap-3">
                <Skeleton className="h-3 w-5 rounded-sm" />
                <Skeleton className="h-3 w-44 rounded-sm" />
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-line bg-card p-5 shadow-[var(--shadow-deck)] sm:p-6">
          <div className="flex justify-center">
            <Skeleton className="h-16 w-20 rounded-full" />
          </div>
          <Skeleton className="mt-4 h-4 w-24 rounded-md" />
          <div className="mt-2 flex flex-col gap-2 sm:flex-row">
            <Skeleton className="h-12 flex-1 rounded-lg" />
            <Skeleton className="h-12 w-full rounded-lg sm:w-28" />
          </div>
          <Skeleton className="mt-5 h-4 w-3/4 rounded-md" />
        </div>
      </div>
    </div>
  );
}
