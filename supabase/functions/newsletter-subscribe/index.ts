import { handlePreflight, jsonResponse, resolveCorsOrigin } from "../_shared/cors.ts";
import { getRequiredIpSalt } from "../_shared/env.ts";
import {
  escapeHtml,
  extractClientIp,
  generateUnsubscribeToken,
  hashClientIp,
} from "../_shared/crypto.ts";
import { isDomainVerifiedForVisitorEmail, sendResendEmail } from "../_shared/email.ts";
import { createServiceClient } from "../_shared/supabase.ts";
import { verifyTurnstileToken } from "../_shared/turnstile.ts";
import { newsletterSubscribeSchema } from "../_shared/validation.ts";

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

  const parsed = newsletterSubscribeSchema.safeParse(body);
  if (!parsed.success) {
    return jsonResponse(
      {
        ok: false,
        error: "Please enter a valid email address and confirm consent.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      400,
      corsOrigin,
    );
  }

  const data = parsed.data;
  if (data.website && data.website.trim().length > 0) {
    return jsonResponse({ ok: false, error: "Invalid submission." }, 400, corsOrigin);
  }

  const clientIp = extractClientIp(request);
  const turnstile = await verifyTurnstileToken(data.turnstileToken, clientIp);
  if (!turnstile.ok) {
    return jsonResponse(
      { ok: false, error: "Spam verification failed. Please retry." },
      400,
      corsOrigin,
    );
  }

  const saltCheck = getRequiredIpSalt();
  if (!saltCheck.ok) {
    return jsonResponse({ ok: false, error: saltCheck.error }, 500, corsOrigin);
  }
  const supabase = createServiceClient();
  const ipHash = await hashClientIp(clientIp, saltCheck.salt);

  const { data: allowed, error: rateError } = await supabase.rpc("consume_rate_limit", {
    p_key: `newsletter:${ipHash}`,
    p_window_seconds: 900,
    p_max_requests: 5,
  });

  if (rateError) {
    return jsonResponse({ ok: false, error: "Unable to verify subscription limits." }, 500, corsOrigin);
  }
  if (!allowed) {
    return jsonResponse(
      { ok: false, error: "Too many subscription attempts. Please wait a few minutes." },
      429,
      corsOrigin,
    );
  }

  const { data: existing, error: lookupError } = await supabase
    .from("newsletter_subscribers")
    .select("id, status")
    .eq("email", data.email)
    .maybeSingle();

  if (lookupError) {
    return jsonResponse({ ok: false, error: "Unable to verify subscription status." }, 500, corsOrigin);
  }

  if (existing && existing.status === "subscribed") {
    return jsonResponse(
      {
        ok: true,
        status: "subscribed",
        alreadySubscribed: true,
        message: "This email address is already subscribed to Solensa Enterprise updates.",
      },
      200,
      corsOrigin,
    );
  }

  const { rawToken, tokenHash } = await generateUnsubscribeToken();
  const nowIso = new Date().toISOString();

  let subscriberId: string;
  if (existing) {
    const { data: updated, error: updateError } = await supabase
      .from("newsletter_subscribers")
      .update({
        status: "subscribed",
        consent_given: true,
        consent_source: data.consentSource,
        consent_at: nowIso,
        unsubscribe_token_hash: tokenHash,
        ip_hash: ipHash,
        subscribed_at: nowIso,
        unsubscribed_at: null,
        email_status: "pending",
      })
      .eq("id", existing.id)
      .select("id")
      .single();

    if (updateError || !updated) {
      return jsonResponse({ ok: false, error: "Could not reactivate your subscription." }, 500, corsOrigin);
    }
    subscriberId = updated.id;
  } else {
    const { data: inserted, error: insertError } = await supabase
      .from("newsletter_subscribers")
      .insert({
        email: data.email,
        status: "subscribed",
        consent_given: true,
        consent_source: data.consentSource,
        consent_at: nowIso,
        unsubscribe_token_hash: tokenHash,
        ip_hash: ipHash,
        subscribed_at: nowIso,
      })
      .select("id")
      .single();

    if (insertError || !inserted) {
      return jsonResponse({ ok: false, error: "Could not save your subscription." }, 500, corsOrigin);
    }
    subscriberId = inserted.id;
  }

  let emailStatus: "sent" | "failed" | "skipped" = "skipped";
  let emailError: string | null = null;
  let emailProviderId: string | null = null;

  if (isDomainVerifiedForVisitorEmail()) {
    const siteUrl = (Deno.env.get("PUBLIC_SITE_URL") || "https://solensaenterprise.com").replace(/\/+$/, "");
    const unsubscribeUrl = `${siteUrl}/unsubscribe/?token=${encodeURIComponent(rawToken)}`;
    const result = await sendResendEmail({
      to: data.email,
      subject: "Subscription confirmed — Solensa Enterprise",
      html: `
        <p>You are subscribed to occasional updates from Solensa Enterprise.</p>
        <p>If you wish to unsubscribe at any time, use this link:</p>
        <p><a href="${escapeHtml(unsubscribeUrl)}">${escapeHtml(unsubscribeUrl)}</a></p>
      `,
    });
    emailStatus = result.status;
    emailError = result.error;
    emailProviderId = result.providerId;
  }

  await supabase
    .from("newsletter_subscribers")
    .update({
      email_status: emailStatus,
      email_provider_id: emailProviderId,
      email_error: emailError,
    })
    .eq("id", subscriberId);

  await supabase.from("audit_logs").insert({
    action: existing ? "newsletter_resubscribed" : "newsletter_subscribed",
    entity_type: "newsletter_subscriber",
    entity_id: subscriberId,
    metadata: { consent_source: data.consentSource, email_status: emailStatus },
    ip_hash: ipHash,
  });

  return jsonResponse(
    {
      ok: true,
      status: "subscribed",
      alreadySubscribed: false,
      emailStatus,
      message: "Subscription confirmed.",
    },
    existing ? 200 : 201,
    corsOrigin,
  );
});
