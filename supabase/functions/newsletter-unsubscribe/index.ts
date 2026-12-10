import { handlePreflight, jsonResponse, resolveCorsOrigin } from "../_shared/cors.ts";
import { extractClientIp, hashClientIp, sha256Hex } from "../_shared/crypto.ts";
import { createServiceClient } from "../_shared/supabase.ts";
import { newsletterUnsubscribeSchema } from "../_shared/validation.ts";

Deno.serve(async (request: Request) => {
  const allowedOrigins = Deno.env.get("ALLOWED_ORIGINS");
  const preflight = handlePreflight(request, allowedOrigins, "POST, OPTIONS");
  if (preflight) return preflight;

  const corsOrigin = resolveCorsOrigin(request, allowedOrigins);
  if (request.headers.get("origin") && !corsOrigin) {
    return jsonResponse({ ok: false, error: "Origin not permitted." }, 403, null);
  }
  if (request.method !== "POST") {
    return jsonResponse({ ok: false, error: "Method not allowed." }, 405, corsOrigin);
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: "Invalid JSON payload." }, 400, corsOrigin);
  }

  const parsed = newsletterUnsubscribeSchema.safeParse(body);
  if (!parsed.success) {
    return jsonResponse({ ok: false, error: "Invalid or missing unsubscribe token." }, 400, corsOrigin);
  }

  const supabase = createServiceClient();
  const clientIp = extractClientIp(request);
  const ipSalt = Deno.env.get("IP_HASH_SALT") || "solensa-default-salt";
  const ipHash = await hashClientIp(clientIp, ipSalt);

  const { data: allowed, error: rateError } = await supabase.rpc("consume_rate_limit", {
    p_key: `unsubscribe:${ipHash}`,
    p_window_seconds: 900,
    p_max_requests: 10,
  });

  if (rateError || !allowed) {
    return jsonResponse(
      { ok: false, error: "Too many unsubscribe requests. Please try again shortly." },
      rateError ? 500 : 429,
      corsOrigin,
    );
  }

  const tokenHash = await sha256Hex(parsed.data.token);
  const { data: subscriber, error: lookupError } = await supabase
    .from("newsletter_subscribers")
    .select("id, status")
    .eq("unsubscribe_token_hash", tokenHash)
    .maybeSingle();

  if (lookupError) {
    return jsonResponse({ ok: false, error: "Unable to process unsubscribe request." }, 500, corsOrigin);
  }
  if (!subscriber) {
    return jsonResponse({ ok: false, error: "Unsubscribe link is invalid or expired." }, 404, corsOrigin);
  }

  if (subscriber.status !== "unsubscribed") {
    const { error: updateError } = await supabase
      .from("newsletter_subscribers")
      .update({
        status: "unsubscribed",
        unsubscribed_at: new Date().toISOString(),
      })
      .eq("id", subscriber.id);

    if (updateError) {
      return jsonResponse({ ok: false, error: "Could not complete unsubscribe request." }, 500, corsOrigin);
    }

    await supabase.from("audit_logs").insert({
      action: "newsletter_unsubscribed",
      entity_type: "newsletter_subscriber",
      entity_id: subscriber.id,
      metadata: { via: "token" },
      ip_hash: ipHash,
    });
  }

  return jsonResponse(
    {
      ok: true,
      status: "unsubscribed",
      message: "You have been unsubscribed from Solensa Enterprise updates.",
    },
    200,
    corsOrigin,
  );
});
