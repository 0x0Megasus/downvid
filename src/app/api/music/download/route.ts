import { NextResponse } from "next/server";
import {
  backendHeaders,
  backendUrl,
  getClientIp,
  jsonFromBackend,
} from "@/lib/backend";
import { verifyTurnstile } from "@/lib/turnstile";

export async function POST(request: Request) {
  let body: { sessionId?: unknown; optionId?: unknown; turnstileToken?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 },
    );
  }

  const sessionId =
    typeof body.sessionId === "string" ? body.sessionId.trim() : "";
  const optionId =
    typeof body.optionId === "string" ? body.optionId.trim() : "";
  if (!sessionId || !optionId || sessionId.length > 256 || optionId.length > 64) {
    return NextResponse.json(
      { error: "That list expired — type the song or singer again to get fresh results." },
      { status: 400 },
    );
  }

  const turnstileToken =
    typeof body.turnstileToken === "string" ? body.turnstileToken : undefined;
  const captcha = await verifyTurnstile(
    turnstileToken,
    getClientIp(request),
    "music_download",
  );
  if (!captcha.ok) {
    return NextResponse.json(
      { error: captcha.error || "Captcha verification failed." },
      { status: 403 },
    );
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30_000);
  try {
    const res = await fetch(backendUrl("/api/music/download"), {
      method: "POST",
      headers: backendHeaders(request, { "Content-Type": "application/json" }),
      body: JSON.stringify({ sessionId, optionId }),
      signal: controller.signal,
    });
    let data: unknown;
    try {
      data = await res.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid response from music download service" },
        { status: 502 },
      );
    }
    return jsonFromBackend(res, data);
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") {
      return NextResponse.json(
        { error: "Music download timed out. Please try again." },
        { status: 504 },
      );
    }
    return NextResponse.json(
      { error: "Failed to connect to music download service" },
      { status: 502 },
    );
  } finally {
    clearTimeout(timeout);
  }
}
