export const POLL_INTERVAL_MS = 500;
export const POLL_TIMEOUT_MS = 60_000;
export const REQUEST_TIMEOUT_MS = 15_000;
export const MAX_RETRIES = 3;

export const PHASE_MESSAGES: Record<
  | "connecting"
  | "queued"
  | "downloading"
  | "processing"
  | "uploading"
  | "complete"
  | "error",
  string
> = {
  connecting: "Connecting…",
  queued: "Waiting in line…",
  downloading: "Downloading…",
  processing: "Processing…",
  uploading: "Finishing up…",
  complete: "Starting download…",
  error: "Download failed",
};
