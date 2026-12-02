import type { ReactNode } from "react";
import type { Mode } from "@/types";
import { Wordmark } from "@/components/Wordmark";

interface DownloaderPageShellProps {
  mode: Mode;
  title: ReactNode;
  description: string;
  panelLabel: string;
  children: ReactNode;
}

const STEPS: Record<Mode, string[]> = {
  media: [
    "Copy a video or photo link",
    "Paste it into the box",
    "Download the file",
  ],
  music: [
    "Type a song or artist name",
    "Pick the right match",
    "Download the audio",
  ],
};

/**
 * Shared static shell for the Media (`/`) and Music (`/music`) pages.
 * The task sits in the deck on the right; the left column explains it.
 */
export function DownloaderPageShell({
  mode,
  title,
  description,
  panelLabel,
  children,
}: DownloaderPageShellProps) {
  return (
    <main className="flex-1 px-4 pb-28 pt-5 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-5xl">
        <header className="flex items-center justify-between gap-4">
          <Wordmark />
          <p className="text-xs text-ink-soft sm:text-sm">
            Free. No account. No ads.
          </p>
        </header>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:mt-16 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-14">
          <div className="min-w-0 max-w-xl">
            <h1 className="font-display text-[2.75rem] font-bold leading-[0.95] tracking-[-0.035em] break-words text-ink text-balance sm:text-6xl lg:text-[4.25rem]">
              {title}
            </h1>
            <p className="mt-4 max-w-md text-base leading-relaxed text-ink-soft sm:text-lg">
              {description}
            </p>

            <ol className="mt-8 hidden space-y-2.5 lg:block">
              {STEPS[mode].map((step, i) => (
                <li key={step} className="flex items-baseline gap-3 text-sm">
                  <span className="font-mono text-xs text-ink-soft">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-ink">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <section
            aria-label={panelLabel}
            className="relative min-w-0 rounded-2xl border border-line bg-card p-5 shadow-[var(--shadow-deck)] sm:p-6"
          >
            {children}
          </section>
        </div>
      </div>
    </main>
  );
}
