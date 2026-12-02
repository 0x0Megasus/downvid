import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { Wordmark } from "@/components/Wordmark";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Downvid privacy policy - how we handle your data.",
  openGraph: {
    title: "Privacy Policy | Downvid",
    description: "Downvid takes your privacy seriously.",
  },
};

export default function PrivacyPage() {
  return (
    <>
      <main className="flex-1 px-4 pb-28 pt-5 sm:px-6">
        <div className="mx-auto w-full max-w-2xl">
          <header>
            <Wordmark />
          </header>

          <h1 className="mt-8 font-display text-4xl font-bold tracking-[-0.03em] text-ink sm:text-5xl">
            Privacy
          </h1>

          <div className="mt-6 divide-y divide-line rounded-2xl border border-line bg-card px-5 shadow-[var(--shadow-deck)] sm:px-7">
            <section className="py-6">
              <h2 className="font-display text-lg font-semibold text-ink">
                Information we collect
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Downvid does not collect, store, or share personal information.
                No accounts, logins, or email addresses are needed. Submitted
                links are processed in real time and not stored.
              </p>
            </section>

            <section className="py-6">
              <h2 className="font-display text-lg font-semibold text-ink">
                How we use data
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Links are used only to fetch the media you asked for and deliver
                it to you. Once the transfer is complete, the data is discarded.
              </p>
            </section>

            <section className="py-6">
              <h2 className="font-display text-lg font-semibold text-ink">
                Cookies
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Downvid does not use cookies for tracking or analytics. Minimal
                local storage holds a random ID so music search can work. No
                personal data is stored there.
              </p>
            </section>

            <p className="py-4 text-xs text-ink-soft">
              Last updated:{" "}
              {new Date().toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
        </div>
      </main>

      <Navbar />
    </>
  );
}
