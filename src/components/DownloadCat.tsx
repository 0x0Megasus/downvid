"use client";

import { cn } from "@/lib/utils";

export type CatMood = "idle" | "busy" | "complete" | "sad";

const LABELS: Record<CatMood, string> = {
  idle: "A cat waits beside the downloader",
  busy: "A cat kneads its paws while the download runs",
  complete: "A cat celebrates a finished download",
  sad: "A cat looks sorry the download failed",
};

/**
 * The one resident of the deck. It only moves while a transfer is running,
 * so the animation reads as feedback rather than decoration.
 */
export function DownloadCat({ mood }: { mood: CatMood }) {
  return (
    <div
      role="img"
      aria-label={LABELS[mood]}
      className={cn(
        "relative h-16 w-20 select-none motion-reduce:animate-none",
        mood === "complete" && "animate-cat-hop motion-reduce:animate-none",
      )}
    >
      <svg viewBox="0 0 64 60" className="h-full w-full" aria-hidden="true">
        {/* ground shadow */}
        <ellipse cx="34" cy="55" rx="22" ry="3.4" fill="#1b1814" opacity="0.12" />

        {/* tail */}
        <path
          d="M10 46 C 4 44, 3 36, 8 32 C 11 29.5, 15 30, 16 33"
          fill="none"
          stroke="#cf9f5c"
          strokeWidth="5"
          strokeLinecap="round"
          className={
            mood === "busy"
              ? "animate-cat-tail motion-reduce:animate-none"
              : undefined
          }
        />

        {/* body */}
        <ellipse cx="34" cy="44" rx="20" ry="12" fill="#f6e7c6" />
        <ellipse cx="34" cy="46.5" rx="13" ry="7.5" fill="#ecd5a4" />

        {/* ears */}
        <path d="M20 24 L17 10 L28 17 Z" fill="#f6e7c6" />
        <path d="M48 24 L51 10 L40 17 Z" fill="#f6e7c6" />
        <path d="M21 20 L19.5 13.5 L25.5 17.5 Z" fill="#ffafc5" />
        <path d="M47 20 L48.5 13.5 L42.5 17.5 Z" fill="#ffafc5" />

        {/* head */}
        <circle cx="34" cy="28" r="15" fill="#f6e7c6" />

        {/* stripes */}
        <path
          d="M29 14.5 L29 19 M34 14 L34 19 M39 14.5 L39 19"
          stroke="#e0c492"
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* collar */}
        <path
          d="M22 35 Q 34 42 46 35"
          fill="none"
          stroke="#d83a2b"
          strokeWidth="2.6"
          strokeLinecap="round"
        />

        {/* eyes */}
        {mood === "idle" && (
          <g stroke="#241f18" strokeWidth="1.6" strokeLinecap="round" fill="none">
            <path d="M25 28 q 2.5 2 5 0" />
            <path d="M38 28 q 2.5 2 5 0" />
          </g>
        )}
        {(mood === "busy" || mood === "sad") && (
          <g fill="#241f18">
            <circle cx="27.5" cy="28" r="2" />
            <circle cx="40.5" cy="28" r="2" />
            <circle cx="28.2" cy="27.3" r="0.7" fill="#fff" />
            <circle cx="41.2" cy="27.3" r="0.7" fill="#fff" />
          </g>
        )}
        {mood === "complete" && (
          <g stroke="#241f18" strokeWidth="1.6" strokeLinecap="round" fill="none">
            <path d="M25 29 L27.5 26.5 L30 29" />
            <path d="M38 29 L40.5 26.5 L43 29" />
          </g>
        )}
        {mood === "sad" && (
          <path
            d="M44.5 31 q 1 3 -0.5 4.5"
            stroke="#2743c9"
            strokeWidth="1.4"
            strokeLinecap="round"
            fill="none"
          />
        )}

        {/* blush */}
        {(mood === "busy" || mood === "complete") && (
          <g fill="#ffafc5" opacity="0.8">
            <ellipse cx="23" cy="32" rx="2.4" ry="1.5" />
            <ellipse cx="45" cy="32" rx="2.4" ry="1.5" />
          </g>
        )}

        {/* mouth */}
        {mood === "complete" ? (
          <path
            d="M31 34 q 3 3.5 6 0"
            stroke="#241f18"
            strokeWidth="1.6"
            strokeLinecap="round"
            fill="none"
          />
        ) : (
          <path
            d="M32.5 33.5 q 0 1.5 -1.8 1.5 M35.5 33.5 q 0 1.5 1.8 1.5"
            stroke="#241f18"
            strokeWidth="1.3"
            strokeLinecap="round"
            fill="none"
            transform="translate(-0.5 0)"
          />
        )}

        {/* front paws */}
        <ellipse
          cx="27"
          cy="51"
          rx="4"
          ry="3"
          fill="#f6e7c6"
          stroke="#e0c492"
          strokeWidth="1"
          className={
            mood === "busy"
              ? "animate-cat-knead-left motion-reduce:animate-none"
              : undefined
          }
        />
        <ellipse
          cx="41"
          cy="51"
          rx="4"
          ry="3"
          fill="#f6e7c6"
          stroke="#e0c492"
          strokeWidth="1"
          className={
            mood === "busy"
              ? "animate-cat-knead-right motion-reduce:animate-none"
              : undefined
          }
        />
      </svg>
    </div>
  );
}
