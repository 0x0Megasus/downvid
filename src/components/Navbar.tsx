"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { HomeSkeleton } from "@/components/HomeSkeleton";
import { AboutSkeleton } from "@/components/AboutSkeleton";
import { PrivacySkeleton } from "@/components/PrivacySkeleton";
import type { Mode } from "@/types";
import type { ReactNode } from "react";

interface NavbarProps {
  /** @deprecated No longer needed — active tab is derived from the pathname. */
  activeMode?: Mode;
  /** @deprecated No longer needed — navigation uses route pushes. */
  onModeChange?: (mode: Mode) => void;
}

const SKELETON_DELAY_MS = 150;

const TABS: { id: string; label: string; href: string; icon: ReactNode }[] = [
  {
    id: "media",
    label: "Video",
    href: "/",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" y1="15" x2="12" y2="3" />
      </svg>
    ),
  },
  {
    id: "music",
    label: "Music",
    href: "/music",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d="M9 18V5l12-2v13" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="18" cy="16" r="3" />
      </svg>
    ),
  },
  {
    id: "about",
    label: "About",
    href: "/about",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="16" x2="12" y2="12" />
        <line x1="12" y1="8" x2="12.01" y2="8" />
      </svg>
    ),
  },
  {
    id: "privacy",
    label: "Privacy",
    href: "/privacy",
    icon: (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
      </svg>
    ),
  },
];

function PendingSkeleton({ id }: { id: string }) {
  if (id === "about") return <AboutSkeleton />;
  if (id === "privacy") return <PrivacySkeleton />;
  return <HomeSkeleton />;
}

function modeFromPath(pathname: string): Mode | undefined {
  if (pathname === "/music") return "music";
  if (pathname === "/") return "media";
  return undefined;
}

export function Navbar({ activeMode: activeModeProp }: NavbarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [pending, setPending] = useState<string | null>(null);
  const [shown, setShown] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const failsafe = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navFrom = useRef<string | null>(null);

  const derivedMode = modeFromPath(pathname);
  const activeMode = activeModeProp ?? derivedMode;

  const isActive = (id: string) => {
    if (id === "about") return pathname === "/about";
    if (id === "privacy") return pathname === "/privacy";
    return activeMode === id;
  };

  useEffect(() => {
    if (!pending) return;
    if (navFrom.current === null) return;
    if (pathname === navFrom.current) return;
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
    if (failsafe.current) clearTimeout(failsafe.current);
    failsafe.current = null;
    navFrom.current = null;
    setPending(null);
    setShown(false);
  }, [pathname, pending]);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
      if (failsafe.current) clearTimeout(failsafe.current);
    };
  }, []);

  const handleClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    // Let the browser handle new-tab and download gestures.
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    event.preventDefault();
    if (pending) return;
    if (isActive(id)) return;
    const tab = TABS.find((t) => t.id === id);
    if (!tab) return;
    navFrom.current = pathname;
    setPending(id);
    timer.current = setTimeout(() => setShown(true), SKELETON_DELAY_MS);
    failsafe.current = setTimeout(() => {
      navFrom.current = null;
      setPending(null);
      setShown(false);
    }, 8000);
    router.push(tab.href);
  };

  return (
    <>
      {pending && shown && (
        <div
          className="fixed inset-0 z-40 bg-paper animate-fadeIn motion-reduce:animate-none"
          aria-hidden="true"
        >
          <div className="flex h-full justify-center overflow-hidden px-4 pb-24 pt-5 sm:px-6 lg:px-8">
            <PendingSkeleton id={pending} />
          </div>
        </div>
      )}

      <nav
        aria-label="Primary"
        className="pointer-events-none fixed bottom-0 left-0 right-0 z-50 px-3 pb-3 pt-1"
      >
        <div className="pointer-events-auto mx-auto max-w-md rounded-2xl border border-line bg-card/95 shadow-[var(--shadow-dock)] backdrop-blur-xl safe-area-bottom">
          <div className="flex gap-1 px-1.5 py-1">
            {TABS.map((tab) => {
              const active = pending ? pending === tab.id : isActive(tab.id);
              return (
                <Link
                  key={tab.id}
                  href={tab.href}
                  aria-current={active ? "page" : undefined}
                  onClick={(event) => handleClick(event, tab.id)}
                  className={cn(
                    "flex min-h-[54px] flex-1 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl px-1 py-1.5 transition-colors duration-150",
                    active
                      ? "text-action"
                      : "text-ink-soft hover:bg-paper-2 hover:text-ink",
                  )}
                >
                  {tab.icon}
                  <span className="text-[12px] font-medium">{tab.label}</span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "h-0.5 w-6 rounded-full transition-colors",
                      active ? "bg-action" : "bg-transparent",
                    )}
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </>
  );
}
