import { handlePreflight, jsonResponse, resolveCorsOrigin } from "../_shared/cors.ts";
import { getRequiredIpSalt } from "../_shared/env.ts";
import {
  escapeHtml,
  extractClientIp,
  generateReferenceCode,
  hashClientIp,
  sha256Hex,
} from "../_shared/crypto.ts";
import {
  getAdminNotificationEmail,
  isDomainVerifiedForVisitorEmail,
  sendResendEmail,
} from "../_shared/email.ts";
import { createServiceClient } from "../_shared/supabase.ts";
import { verifyTurnstileToken } from "../_shared/turnstile.ts";
import { inquiryPayloadSchema } from "../_shared/validation.ts";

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

  const parsed = inquiryPayloadSchema.safeParse(body);
  if (!parsed.success) {
    return jsonResponse(
      {
        ok: false,
        error: "Please review the highlighted fields and try again.",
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
      { ok: false, error: "Spam verification failed. Please complete the challenge and retry." },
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

  // Atomic rate limit: max 5 inquiry requests per 15 minutes per IP hash
  const { data: allowed, error: rateError } = await supabase.rpc("consume_rate_limit", {
    p_key: `inquiry:${ipHash}`,
    p_window_seconds: 900,
    p_max_requests: 5,
  });

  if (rateError) {
    return jsonResponse({ ok: false, error: "Unable to verify submission limits." }, 500, corsOrigin);
  }
  if (!allowed) {
    return jsonResponse(
      { ok: false, error: "Too many inquiry attempts. Please wait a few minutes before trying again." },
      429,
      corsOrigin,
    );
  }

  const fingerprint = await sha256Hex(
    [
      data.inquiryKind,
      data.email,
      data.type || "",
      data.country || "",
      data.category || "",
      data.service || "",
      data.message.toLowerCase().replace(/\s+/g, " "),
    ].join("|"),
  );

  const referenceCode = generateReferenceCode("SOL");
  const { data: rpcRows, error: dbError } = await supabase.rpc("submit_inquiry_atomic", {
    p_reference_code: referenceCode,
    p_inquiry_kind: data.inquiryKind,
    p_full_name: data.name,
    p_email: data.email,
    p_company: data.company || null,
    p_phone: data.phone || null,
    p_inquiry_type: data.type || null,
    p_market_slug: data.country || null,
    p_service_category: data.category || null,
    p_service_slug: data.service || null,
    p_message: data.message,
    p_requirements: data.requirements || null,
    p_submission_fingerprint: fingerprint,
    p_ip_hash: ipHash,
    p_dedupe_seconds: 600,
  });

  if (dbError || !Array.isArray(rpcRows) || rpcRows.length === 0) {
    return jsonResponse(
      { ok: false, error: "Could not save your inquiry right now. Please try again shortly." },
      500,
      corsOrigin,
    );
  }

  const saved = rpcRows[0] as { id: string; reference_code: string; is_duplicate: boolean };
  if (saved.is_duplicate) {
    return jsonResponse(
      {
        ok: false,
        duplicate: true,
        referenceCode: saved.reference_code,
        error: `A matching inquiry (${saved.reference_code}) was already received recently.`,
      },
      409,
      corsOrigin,
    );
  }

  // Send admin notification via Resend (never blocks or invalidates persisted DB row)
  const adminEmail = getAdminNotificationEmail();
  const safeName = escapeHtml(data.name);
  const safeEmail = escapeHtml(data.email);
  const safeMessage = escapeHtml(data.message).replaceAll("\n", "<br />");
  const scopeLabel =
    data.inquiryKind === "country"
      ? `Market: ${escapeHtml(data.country || "")} | Category: ${escapeHtml(data.category || "")} | Service: ${escapeHtml(data.service || "")}`
      : `Type: ${escapeHtml(data.type || "General inquiry")}`;

  const adminResult = await sendResendEmail({
    to: adminEmail,
    replyTo: data.email,
    subject: `[Solensa Inquiry ${saved.reference_code}] ${data.name}`,
    html: `
      <h2>New Solensa Enterprise Inquiry</h2>
      <p><strong>Reference:</strong> ${saved.reference_code}</p>
      <p><strong>Kind:</strong> ${escapeHtml(data.inquiryKind)}</p>
      <p><strong>Scope:</strong> ${scopeLabel}</p>
      <p><strong>Name:</strong> ${safeName}</p>
      <p><strong>Email:</strong> ${safeEmail}</p>
      <p><strong>Company:</strong> ${escapeHtml(data.company || "—")}</p>
      <p><strong>Phone:</strong> ${escapeHtml(data.phone || "—")}</p>
      <p><strong>Message:</strong><br />${safeMessage}</p>
      ${data.requirements ? `<p><strong>Additional requirements:</strong><br />${escapeHtml(data.requirements).replaceAll("\n", "<br />")}</p>` : ""}
    `,
  });

  let visitorConfirmationSent = false;
  if (isDomainVerifiedForVisitorEmail()) {
    const visitorResult = await sendResendEmail({
      to: data.email,
      subject: `We received your inquiry (${saved.reference_code}) — Solensa Enterprise`,
      html: `
        <p>Hello ${safeName},</p>
        <p>Thank you for contacting Solensa Enterprise. Your inquiry has been recorded under reference <strong>${saved.reference_code}</strong>.</p>
        <p>Our team will review your submission and respond accordingly.</p>
        <p>— Solensa Enterprise</p>
      `,
    });
    visitorConfirmationSent = visitorResult.status === "sent";
  }

  await supabase
    .from("inquiries")
    .update({
      email_status: adminResult.status,
      email_provider_id: adminResult.providerId,
      email_error: adminResult.error,
    })
    .eq("id", saved.id);

  await supabase.from("audit_logs").insert({
    action: adminResult.status === "sent" ? "inquiry_email_sent" : "inquiry_email_failed",
    entity_type: "inquiry",
    entity_id: saved.id,
    metadata: {
      email_status: adminResult.status,
      provider_id: adminResult.providerId,
      error: adminResult.error,
      visitor_confirmation_sent: visitorConfirmationSent,
    },
    ip_hash: ipHash,
  });

  return jsonResponse(
    {
      ok: true,
      referenceCode: saved.reference_code,
      status: "new",
      emailStatus: adminResult.status,
      visitorConfirmationSent,
    },
    201,
    corsOrigin,
  );
});
