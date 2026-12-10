export type TurnstileResult = {
  ok: boolean;
  errorCodes?: string[];
};

export async function verifyTurnstileToken(
  token: string | undefined,
  remoteIp: string,
): Promise<TurnstileResult> {
  const secret = Deno.env.get("TURNSTILE_SECRET_KEY")?.trim();
  const bypassFlag = Deno.env.get("TURNSTILE_ENABLED")?.trim().toLowerCase();

  // Only allow bypass when explicitly disabled in isolated dev/test configuration
  if (bypassFlag === "false") {
    return { ok: true };
  }

  if (!secret) {
    return { ok: false, errorCodes: ["missing-turnstile-secret"] };
  }

  if (!token || token.trim().length < 10) {
    return { ok: false, errorCodes: ["missing-input-response"] };
  }

  const body = new URLSearchParams({
    secret,
    response: token.trim(),
    remoteip: remoteIp,
  });

  try {
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString(),
    });
    if (!response.ok) {
      return { ok: false, errorCodes: [`http-${response.status}`] };
    }
    const payload = (await response.json()) as { success?: boolean; "error-codes"?: string[] };
    return {
      ok: Boolean(payload.success),
      errorCodes: payload["error-codes"],
    };
  } catch {
    return { ok: false, errorCodes: ["turnstile-network-error"] };
  }
}
