"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { Input } from "./ui/Input";
import { Button } from "./ui/Button";
import { ProgressBar } from "./ui/ProgressBar";
import { DownloadCat, type CatMood } from "./DownloadCat";
import { Turnstile } from "./Turnstile";
import { submitDownload, getFileDownloadUrl } from "@/lib/api";
import { checkUrl } from "@/lib/validators";
import { useProgress } from "@/hooks/useProgress";
import { useTurnstile } from "@/hooks/useTurnstile";

export function MediaDownloader() {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [downloadId, setDownloadId] = useState<string | null>(null);
  const [requesting, setRequesting] = useState(false);
  const { progress, status, statusMessage, startPolling, reset } =
    useProgress();
  const {
    token: turnstileToken,
    setToken: setTurnstileToken,
    reset: resetTurnstile,
    resetKey: turnstileResetKey,
    siteKey: turnstileSiteKey,
    enabled: turnstileEnabled,
  } = useTurnstile();
  const idRef = useRef<string | null>(null);

  const triggerBrowserDownload = useCallback((id: string) => {
    const a = document.createElement("a");
    a.href = getFileDownloadUrl(id);
    a.download = "";
    document.body.appendChild(a);
    a.click();
    a.remove();
  }, []);

  useEffect(() => {
    if (status === "complete" && idRef.current) {
      const id = idRef.current;
      setDownloadId(id);
      setUrl("");
      triggerBrowserDownload(id);
    }
  }, [status, triggerBrowserDownload]);

  useEffect(() => {
    return () => {
      idRef.current = null;
    };
  }, []);

  const handleSubmit = useCallback(async () => {
    setError("");
    setDownloadId(null);
    const trimmed = url.trim();
    if (!trimmed) {
      setError("Paste a video link first.");
      return;
    }
    const check = checkUrl(trimmed);
    if (check === "invalid") {
      setError("That isn't a link yet. Paste the full address, starting with https://");
      return;
    }
    if (check === "unsupported") {
      setError("That site isn't supported yet. Try YouTube, TikTok or Instagram.");
      return;
    }
    if (turnstileEnabled && !turnstileToken) {
      setError("Complete the verification first.");
      return;
    }

    setRequesting(true);
    try {
      const { id } = await submitDownload(trimmed, turnstileToken || undefined);
      idRef.current = id;
      startPolling(id);
    } catch (err) {
      idRef.current = null;
      setError(
        err instanceof Error ? err.message : "Could not reach the service. Try again.",
      );
      reset();
    } finally {
      setRequesting(false);
      resetTurnstile();
    }
  }, [url, startPolling, reset, turnstileToken, turnstileEnabled, resetTurnstile]);

  const handleReset = useCallback(() => {
    idRef.current = null;
    setDownloadId(null);
    setError("");
    setRequesting(false);
    reset();
  }, [reset]);

  const isBusy =
    requesting ||
    status === "connecting" ||
    status === "downloading" ||
    status === "processing";
  const isEmpty = !url.trim();

  const mood: CatMood =
    status === "complete"
      ? "complete"
      : status === "error"
        ? "sad"
        : isBusy
          ? "busy"
          : "idle";

  return (
    <div className="space-y-5">
      <div className="flex justify-center">
        <DownloadCat mood={mood} />
      </div>

      <div className="space-y-2">
        <label
          htmlFor="media-url"
          className="block text-sm font-semibold text-ink"
        >
          Video link
        </label>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start">
          <Input
            id="media-url"
            type="url"
            inputMode="url"
            autoComplete="off"
            spellCheck={false}
            placeholder="https://…"
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              if (error) setError("");
              if (status !== "idle") {
                idRef.current = null;
                setDownloadId(null);
                reset();
              }
            }}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            error={error || undefined}
            disabled={isBusy}
            aria-label="Video link"
          />
          <Button
            onClick={handleSubmit}
            loading={isBusy}
            size="lg"
            disabled={isEmpty || isBusy || (turnstileEnabled && !turnstileToken)}
            className="w-full shrink-0 sm:w-auto sm:min-w-[116px]"
          >
            Download
          </Button>
        </div>
      </div>

      {turnstileEnabled && !isBusy && (
        <div className="flex justify-center">
          <Turnstile
            key={turnstileResetKey}
            siteKey={turnstileSiteKey}
            action="download"
            onToken={setTurnstileToken}
          />
        </div>
      )}

      {isBusy && (
        <div
          className="animate-fadeIn rounded-xl border border-line bg-paper-2/60 p-4 motion-reduce:animate-none"
          aria-live="polite"
        >
          <div className="flex items-baseline justify-between gap-3">
            <p className="min-w-0 truncate text-sm text-ink">
              {requesting ? "Sending your link…" : statusMessage}
            </p>
            <span className="shrink-0 font-mono text-sm tabular-nums text-ink-soft">
              {progress}%
            </span>
          </div>
          <ProgressBar value={progress} className="mt-3" />
        </div>
      )}

      {status === "error" && (
        <div
          className="animate-fadeIn flex items-center justify-between gap-3 rounded-xl border border-danger/30 bg-danger-soft px-4 py-3 motion-reduce:animate-none"
          role="alert"
        >
          <p className="text-sm text-ink">
            {statusMessage || "The transfer stopped. Check the link and try again."}
          </p>
          <Button variant="secondary" size="sm" onClick={handleReset}>
            Retry
          </Button>
        </div>
      )}

      {status === "complete" && downloadId && (
        <p className="animate-fadeIn flex items-center gap-2 text-sm text-ok motion-reduce:animate-none">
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
          Downloaded. Paste another link whenever you like.
        </p>
      )}

      {status === "idle" && (
        <p className="text-sm leading-relaxed text-ink-soft">
          Works with YouTube, TikTok, Instagram, Facebook and more.
        </p>
      )}
    </div>
  );
}
