"use client";

import { useCallback, useState } from "react";

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

/**
 * Manages a single-use Turnstile token.
 * `reset()` clears the token and remounts the widget so the next action
 * gets a fresh challenge. No-op when no site key is configured.
 */
export function useTurnstile() {
  const [token, setToken] = useState("");
  const [resetKey, setResetKey] = useState(0);

  const reset = useCallback(() => {
    setToken("");
    setResetKey((key) => key + 1);
  }, []);

  return {
    token,
    setToken,
    reset,
    resetKey,
    siteKey: SITE_KEY,
    enabled: Boolean(SITE_KEY),
  };
}
