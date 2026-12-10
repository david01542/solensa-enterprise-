export type EnvValidation = {
  ok: boolean;
  missing: string[];
  warnings: string[];
};

export function validateEdgeEnv(): EnvValidation {
  const missing: string[] = [];
  const warnings: string[] = [];

  const isProd = (Deno.env.get("ENVIRONMENT") || "").trim().toLowerCase() === "production";
  const supabaseUrl = Deno.env.get("SUPABASE_URL")?.trim();
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")?.trim();
  const ipSalt = Deno.env.get("IP_HASH_SALT")?.trim();
  const resendKey = Deno.env.get("RESEND_API_KEY")?.trim();
  const turnstileEnabled = Deno.env.get("TURNSTILE_ENABLED")?.trim().toLowerCase() !== "false";
  const turnstileSecret = Deno.env.get("TURNSTILE_SECRET_KEY")?.trim();
  const allowedOrigins = Deno.env.get("ALLOWED_ORIGINS")?.trim();

  if (!supabaseUrl) missing.push("SUPABASE_URL");
  if (!serviceKey) missing.push("SUPABASE_SERVICE_ROLE_KEY");

  if (isProd) {
    if (!ipSalt || ipSalt.length < 16) missing.push("IP_HASH_SALT");
    if (!allowedOrigins) missing.push("ALLOWED_ORIGINS");
    if (turnstileEnabled && !turnstileSecret) missing.push("TURNSTILE_SECRET_KEY");
    if (!resendKey) warnings.push("RESEND_API_KEY is unset; notifications will be recorded as skipped.");
  } else {
    if (!ipSalt) warnings.push("IP_HASH_SALT is unset; using non-production fallback.");
    if (!resendKey) warnings.push("RESEND_API_KEY is unset.");
  }

  return { ok: missing.length === 0, missing, warnings };
}

export function getRequiredIpSalt(): { ok: true; salt: string } | { ok: false; error: string } {
  const isProd = (Deno.env.get("ENVIRONMENT") || "").trim().toLowerCase() === "production";
  const ipSalt = Deno.env.get("IP_HASH_SALT")?.trim();
  if (isProd && (!ipSalt || ipSalt.length < 16)) {
    return { ok: false, error: "Server hashing configuration incomplete." };
  }
  return { ok: true, salt: ipSalt || "solensa-dev-salt" };
}
