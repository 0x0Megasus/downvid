"use client";

import { Input } from "./ui/Input";
import { Button } from "./ui/Button";
import { ProgressBar } from "./ui/ProgressBar";
import { Skeleton } from "./ui/Skeleton";
import { DownloadCat, type CatMood } from "./DownloadCat";
import { Turnstile } from "./Turnstile";
import { useMusicSearch } from "@/hooks/useMusicSearch";
import { useTurnstile } from "@/hooks/useTurnstile";

const SYSTEM_BUTTON_LABELS = new Set([
  "next", "prev", "back", "cancel", "menu", "search", "more", "select",
]);

const SKELETON_ROWS = 4;

export function MusicSearch() {
  const {
    query,
    setQuery,
    suggestions,
    selectedSuggestion,
    isSearching,
    isDownloading,
    error,
    progress,
    status,
    statusMessage,
    downloadId,
    completedTitle,
    sessionId,
    handleSearch,
    handleSelect,
    retryDownload,
    dismissResult,
  } = useMusicSearch();

  const {
    token: turnstileToken,
    setToken: setTurnstileToken,
    reset: resetTurnstile,
    resetKey: turnstileResetKey,
    siteKey: turnstileSiteKey,
    enabled: turnstileEnabled,
  } = useTurnstile();

  const isBusy =
    status === "connecting" ||
    status === "downloading" ||
    status === "processing";
  const isEmpty = !query.trim();

  const mood: CatMood =
    status === "complete"
      ? "complete"
      : status === "error"
        ? "sad"
        : isBusy || isSearching || isDownloading
          ? "busy"
          : "idle";

  const showTurnstile =
    turnstileEnabled &&
    !isDownloading &&
    !isBusy &&
    (suggestions.length > 0 || (status === "error" && !!selectedSuggestion));

  return (
    <div className="space-y-5">
      <div className="flex justify-center">
        <DownloadCat mood={mood} />
      </div>

      <div className="space-y-2">
        <label
          htmlFor="music-query"
          className="block text-sm font-semibold text-ink"
        >
          Song or artist
        </label>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
          <Input
            id="music-query"
            type="text"
            autoComplete="off"
            spellCheck={false}
            placeholder="e.g. Fleetwood Mac"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (status !== "idle") dismissResult();
            }}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            error={error || undefined}
            disabled={isSearching || isBusy || isDownloading}
            aria-label="Song or artist"
          />
          <Button
            onClick={handleSearch}
            loading={isSearching}
            size="lg"
            disabled={isEmpty || isSearching || isBusy || isDownloading}
            className="w-full shrink-0 sm:w-auto sm:min-w-[116px]"
          >
            {isSearching ? "Finding" : "Find song"}
          </Button>
        </div>
      </div>

      {showTurnstile && (
        <div className="flex justify-center">
          <Turnstile
            key={turnstileResetKey}
            siteKey={turnstileSiteKey}
            action="music_download"
            onToken={setTurnstileToken}
          />
        </div>
      )}

      {isSearching && (
        <div className="space-y-2" aria-busy="true" aria-label="Finding matches">
          {Array.from({ length: SKELETON_ROWS }).map((_, i) => (
            <div
              key={i}
              className="rounded-xl border border-line bg-paper-2/50 px-4 py-3.5"
            >
              <Skeleton className="h-3.5 w-3/4 rounded" animated />
              <div className="mt-2 w-1/3">
                <Skeleton className="h-2.5 rounded" animated />
              </div>
            </div>
          ))}
        </div>
      )}

      {!isSearching && selectedSuggestion && (isDownloading || isBusy) && (
        <div
          className="animate-fadeIn rounded-xl border border-line bg-paper-2/60 p-4 motion-reduce:animate-none"
          aria-live="polite"
        >
          <p className="truncate text-sm font-medium text-ink">
            {selectedSuggestion.title}
          </p>
          {isDownloading && !isBusy && (
            <div className="mt-2 space-y-2" aria-busy="true" aria-label="Requesting download">
              <Skeleton className="h-3.5 w-3/4" />
              <Skeleton className="h-2.5 w-1/2" />
            </div>
          )}
          {isBusy && (
            <>
              <div className="mt-2 flex items-baseline justify-between gap-3">
                <p className="min-w-0 truncate text-xs text-ink-soft">
                  {statusMessage}
                </p>
                <span className="shrink-0 font-mono text-xs tabular-nums text-ink-soft">
                  {progress}%
                </span>
              </div>
              <ProgressBar value={progress} className="mt-3" />
            </>
          )}
        </div>
      )}

      {status === "error" && selectedSuggestion && (
        <div
          className="animate-fadeIn flex items-center justify-between gap-3 rounded-xl border border-danger/30 bg-danger-soft px-4 py-3 motion-reduce:animate-none"
          role="alert"
        >
          <p className="text-sm text-ink">
            {statusMessage || "The transfer stopped. Try again."}
          </p>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              retryDownload(turnstileToken || undefined);
              resetTurnstile();
            }}
            disabled={turnstileEnabled && !turnstileToken}
          >
            Retry
          </Button>
        </div>
      )}

      {status === "complete" && downloadId && (
        <div className="animate-fadeIn rounded-xl border border-ok/30 bg-ok-soft px-4 py-3 motion-reduce:animate-none">
          {completedTitle && (
            <p className="truncate text-sm font-medium text-ink">
              {completedTitle}
            </p>
          )}
          <p className="mt-0.5 flex items-center gap-2 text-sm text-ok">
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4 shrink-0"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
            Downloaded. Type another song for fresh results.
          </p>
        </div>
      )}

      {!isSearching &&
        !isDownloading &&
        !isBusy &&
        status !== "complete" &&
        status !== "error" &&
        sessionId &&
        suggestions.length > 0 && (
          <ol className="stagger-children max-h-[42vh] divide-y divide-line overflow-y-auto rounded-xl border border-line bg-card">
            {suggestions
              .filter(
                (s) =>
                  !SYSTEM_BUTTON_LABELS.has(s.label.toLowerCase().trim()) &&
                  s.label !== String(s.index),
              )
              .map((suggestion) => (
                <li key={suggestion.index}>
                  <button
                    onClick={() => {
                      handleSelect(suggestion, turnstileToken || undefined);
                      resetTurnstile();
                    }}
                    disabled={turnstileEnabled && !turnstileToken}
                    className="min-h-[56px] w-full cursor-pointer px-4 py-3 text-left transition-colors duration-150 hover:bg-paper-2 active:bg-paper-2 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <span className="block truncate text-sm font-medium text-ink">
                      {suggestion.title}
                    </span>
                    <span className="mt-0.5 block truncate text-xs text-ink-soft">
                      {suggestion.label}
                    </span>
                  </button>
                </li>
              ))}
          </ol>
        )}

      {!isSearching &&
        !isDownloading &&
        !isBusy &&
        status !== "complete" &&
        suggestions.length === 0 &&
        !error && (
          <p className="text-sm text-ink-soft">
            Results appear here after you search.
          </p>
        )}
    </div>
  );
}
