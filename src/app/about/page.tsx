import type { Metadata } from "next";
import { PLATFORMS } from "@/types";
import { Navbar } from "@/components/Navbar";
import { Wordmark } from "@/components/Wordmark";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about Downvid - the free, no-login video and music downloader.",
  openGraph: {
    title: "About Downvid",
    description: "Free video and music downloader. No login required.",
  },
};

export default function AboutPage() {
  return (
    <>
      <main className="flex-1 px-4 pb-28 pt-5 sm:px-6">
        <div className="mx-auto w-full max-w-2xl">
          <header>
            <Wordmark />
          </header>

          <h1 className="mt-8 font-display text-4xl font-bold tracking-[-0.03em] text-ink sm:text-5xl">
            About
          </h1>

          <div className="mt-6 divide-y divide-line rounded-2xl border border-line bg-card px-5 shadow-[var(--shadow-deck)] sm:px-7">
            <section className="py-6">
              <h2 className="font-display text-lg font-semibold text-ink">
                What is Downvid?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Downvid is a free online tool that turns a link or a song name
                into a file you keep. No account, no login, no ads.
              </p>
            </section>

            <section className="py-6">
              <h2 className="font-display text-lg font-semibold text-ink">
                Video and photo downloads
              </h2>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-ink-soft marker:text-ink">
                <li>Copy the link to a video or photo.</li>
                <li>Paste it into the box on the Video tab.</li>
                <li>Press Download. The file saves when it is ready.</li>
              </ol>
            </section>

            <section className="py-6">
              <h2 className="font-display text-lg font-semibold text-ink">
                Music downloads
              </h2>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-ink-soft marker:text-ink">
                <li>Open the Music tab and type a song or artist.</li>
                <li>Pick your track from the matches.</li>
                <li>The audio downloads once it is processed.</li>
              </ol>
              <p className="mt-3 text-xs leading-relaxed text-ink-soft">
                No link needed. Each search creates a temporary session that
                ends after one download.
              </p>
            </section>

            <section className="py-6">
              <h2 className="font-display text-lg font-semibold text-ink">
                Supported platforms
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                {PLATFORMS.slice(0, -1).join(", ")} and{" "}
                {PLATFORMS[PLATFORMS.length - 1]}.
              </p>
            </section>

            <section className="py-6">
              <h2 className="font-display text-lg font-semibold text-ink">
                Why Downvid?
              </h2>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-ink-soft marker:text-action">
                <li>Free to use, with no account or login.</li>
                <li>No ads or pop-ups in the way.</li>
                <li>Works on desktop and on a phone.</li>
                <li>Downloads are processed and then discarded.</li>
              </ul>
            </section>
          </div>
        </div>
      </main>

      <Navbar />
    </>
  );
}
