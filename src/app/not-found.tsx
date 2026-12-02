import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-1 items-center justify-center px-4 pb-24 pt-6">
      <div className="w-full max-w-md rounded-2xl border border-line bg-card p-6 shadow-[var(--shadow-deck)]">
        <p className="font-mono text-sm text-ink-soft">404</p>
        <h2 className="mt-1 font-display text-2xl font-bold tracking-[-0.02em] text-ink">
          Nothing here
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          This address has no page. Head back and paste a link.
        </p>
        <Link
          href="/"
          className="mt-5 inline-flex h-11 items-center rounded-lg bg-action px-5 text-sm font-semibold text-on-action transition-colors hover:bg-action-hover active:translate-y-px"
        >
          Back to Downvid
        </Link>
      </div>
    </div>
  );
}
