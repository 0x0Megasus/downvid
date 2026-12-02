const SITEVERIFY_URL =
  "https://challenges.cloudflare.com/turnstile/v0/siteverify";

export function turnstileEnabled(): boolean {
  return Boolean(process.env.TURNSTILE_SECRET_KEY);
}

interface VerifyResult {
  ok: boolean;
  error?: string;
}

/**
 * Verify a Turnstile token server-side. Tokens are single-use.
 * When TURNSTILE_SECRET_KEY is unset (local dev), verification is skipped.
 */
export async function verifyTurnstile(
  token: string | undefined,
  clientIp: string | null,
  expectedAction?: string,
): Promise<VerifyResult> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return { ok: true };

  if (!token || token.length > 2048) {
    return { ok: false, error: "Captcha verification is required." };
  }

  const body = new URLSearchParams();
  body.set("secret", secret);
  body.set("response", token);
  if (clientIp) body.set("remoteip", clientIp);

  try {
    const res = await fetch(SITEVERIFY_URL, {
      method: "POST",
      body,
      cache: "no-store",
    });
    const data = (await res.json().catch(() => ({}))) as {
      success?: boolean;
      action?: string;
      "error-codes"?: string[];
    };

    if (!data.success) {
      return { ok: false, error: "Captcha verification failed. Please try again." };
    }

    if (expectedAction && data.action && data.action !== expectedAction) {
      return { ok: false, error: "Captcha verification failed. Please try again." };
    }

    return { ok: true };
  } catch {
    return { ok: false, error: "Could not verify captcha. Please try again." };
  }
}
