import { Skeleton } from "@/components/ui/Skeleton";

function TextBlock({ lines }: { lines: string[] }) {
  return (
    <div className="space-y-2">
      {lines.map((w, i) => (
        <Skeleton key={i} className={`h-3 rounded-sm ${w}`} />
      ))}
    </div>
  );
}

export function AboutSkeleton() {
  return (
    <div
      className="w-full max-w-2xl mx-auto"
      aria-busy="true"
      aria-label="Loading about page"
    >
      <Skeleton className="h-6 w-24 rounded-md" />
      <Skeleton className="mt-8 h-12 w-32 rounded-lg" />

      <div className="mt-6 divide-y divide-line rounded-2xl border border-line bg-card px-5 shadow-[var(--shadow-deck)] sm:px-7">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="space-y-3 py-6">
            <Skeleton className="h-4 w-2/5 rounded-sm" />
            <TextBlock lines={["w-full", "w-11/12", "w-2/3"]} />
          </div>
        ))}
      </div>
    </div>
  );
}
