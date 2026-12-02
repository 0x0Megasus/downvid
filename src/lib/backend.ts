import { NextResponse } from "next/server";

const DEFAULT_API_BASE = "http://localhost:5000";

export function backendBase(): string {
  return (
    process.env.BACKEND_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    DEFAULT_API_BASE
  ).replace(/\/+$/, "");
}

export function backendUrl(path: string): string {
  return `${backendBase()}${path.startsWith("/") ? path : `/${path}`}`;
}

function safeIp(value: string | null): string | null {
  const candidate = value?.split(",")[0]?.trim();
  if (!candidate || candidate.length > 64) return null;
  return /^[0-9a-fA-F:.]{3,64}$/.test(candidate) ? candidate : null;
}

export function getClientIp(request: Request): string | null {
  return (
    safeIp(request.headers.get("x-forwarded-for")) ||
    safeIp(request.headers.get("x-real-ip"))
  );
}

/**
 * Headers for calling the backend from a server-side route handler.
 * The API key never reaches the browser; the client IP is forwarded so the
 * backend can rate-limit real users instead of the proxy's egress IP.
 */
export function backendHeaders(
  request: Request,
  extra: Record<string, string> = {},
): Record<string, string> {
  const headers: Record<string, string> = { ...extra };

  const key = process.env.BACKEND_API_KEY;
  if (key) headers["x-api-key"] = key;

  const ip = getClientIp(request);
  if (ip) headers["x-client-ip"] = ip;

  return headers;
}

/** Forward a backend JSON response, preserving Retry-After for 429s. */
export function jsonFromBackend(res: Response, data: unknown): NextResponse {
  const headers: Record<string, string> = {};
  const retryAfter = res.headers.get("retry-after");
  if (retryAfter) headers["Retry-After"] = retryAfter;

  return NextResponse.json(data, { status: res.status, headers });
}
