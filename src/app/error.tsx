"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex flex-1 items-center justify-center px-4 pb-24 pt-6">
      <div className="w-full max-w-md rounded-2xl border border-line bg-card p-6 shadow-[var(--shadow-deck)]">
        <p className="font-mono text-sm text-ink-soft">Downvid</p>
        <h2 className="mt-1 font-display text-2xl font-bold tracking-[-0.02em] text-ink">
          This page stopped loading
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          {error.message || "Reload the page to pick up where you left off."}
        </p>
        <button
          onClick={reset}
          className="mt-5 h-11 rounded-lg bg-action px-5 text-sm font-semibold text-on-action transition-colors hover:bg-action-hover active:translate-y-px"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
