import { handlePreflight, jsonResponse, resolveCorsOrigin } from "../_shared/cors.ts";
import { escapeHtml, extractClientIp, hashClientIp } from "../_shared/crypto.ts";
import { getAdminNotificationEmail, sendResendEmail } from "../_shared/email.ts";
import { getRequiredIpSalt } from "../_shared/env.ts";
import { createAnonClientWithJwt, createServiceClient } from "../_shared/supabase.ts";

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

  const authHeader = request.headers.get("authorization") || "";
  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  if (!match) {
    return jsonResponse({ ok: false, error: "Authentication required." }, 401, corsOrigin);
  }

  const jwt = match[1].trim();
  const userClient = createAnonClientWithJwt(jwt);
  const { data: userData, error: userError } = await userClient.auth.getUser();
  if (userError || !userData?.user) {
    return jsonResponse({ ok: false, error: "Invalid or expired session." }, 401, corsOrigin);
  }

  const serviceClient = createServiceClient();
  const { data: adminProfile, error: profileError } = await serviceClient
    .from("admin_profiles")
    .select("id, is_active")
    .eq("id", userData.user.id)
    .maybeSingle();

  if (profileError || !adminProfile || !adminProfile.is_active) {
    return jsonResponse({ ok: false, error: "Administrator access denied." }, 403, corsOrigin);
  }

  let body: { entityType?: string; id?: string };
  try {
    body = (await request.json()) as { entityType?: string; id?: string };
  } catch {
    return jsonResponse({ ok: false, error: "Invalid JSON payload." }, 400, corsOrigin);
  }

  const entityType = body.entityType;
  const id = body.id?.trim();
  if ((entityType !== "inquiry" && entityType !== "job_application") || !id || !/^[0-9a-f-]{36}$/i.test(id)) {
    return jsonResponse({ ok: false, error: "Valid entityType and UUID id are required." }, 400, corsOrigin);
  }

  const adminEmail = getAdminNotificationEmail();
  const saltCheck = getRequiredIpSalt();
  const ipHash = await hashClientIp(extractClientIp(request), saltCheck.ok ? saltCheck.salt : "solensa-admin-fallback");

  if (entityType === "inquiry") {
    const { data: row, error } = await serviceClient
      .from("inquiries")
      .select("*")
      .eq("id", id)
      .maybeSingle();

    if (error || !row) {
      return jsonResponse({ ok: false, error: "Inquiry not found." }, 404, corsOrigin);
    }

    const result = await sendResendEmail({
      to: adminEmail,
      replyTo: row.email,
      subject: `[Solensa Inquiry Retry ${row.reference_code}] ${row.full_name}`,
      html: `
        <h2>Retried Inquiry Notification</h2>
        <p><strong>Reference:</strong> ${escapeHtml(row.reference_code)}</p>
        <p><strong>Name:</strong> ${escapeHtml(row.full_name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(row.email)}</p>
        <p><strong>Message:</strong><br />${escapeHtml(row.message).replaceAll("\n", "<br />")}</p>
      `,
    });

    await serviceClient
      .from("inquiries")
      .update({
        email_status: result.status,
        email_provider_id: result.providerId,
        email_error: result.error,
      })
      .eq("id", row.id);

    await serviceClient.from("audit_logs").insert({
      actor_id: adminProfile.id,
      action: "inquiry_email_retried",
      entity_type: "inquiry",
      entity_id: row.id,
      metadata: { email_status: result.status, attempts: result.attempts, error: result.error },
      ip_hash: ipHash,
    });

    return jsonResponse(
      { ok: result.status === "sent", emailStatus: result.status, error: result.error },
      result.status === "sent" ? 200 : 502,
      corsOrigin,
    );
  }

  const { data: appRow, error: appErr } = await serviceClient
    .from("job_applications")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (appErr || !appRow) {
    return jsonResponse({ ok: false, error: "Job application not found." }, 404, corsOrigin);
  }

  const result = await sendResendEmail({
    to: adminEmail,
    replyTo: appRow.applicant_email,
    subject: `[Solensa Careers Retry ${appRow.reference_code}] ${appRow.position} — ${appRow.applicant_name}`,
    html: `
      <h2>Retried Job Application Notification</h2>
      <p><strong>Reference:</strong> ${escapeHtml(appRow.reference_code)}</p>
      <p><strong>Applicant:</strong> ${escapeHtml(appRow.applicant_name)} (${escapeHtml(appRow.applicant_email)})</p>
      <p><strong>Position:</strong> ${escapeHtml(appRow.position)}</p>
      <p><strong>CV:</strong> ${escapeHtml(appRow.cv_filename)}</p>
    `,
  });

  await serviceClient
    .from("job_applications")
    .update({
      email_status: result.status,
      email_provider_id: result.providerId,
      email_error: result.error,
    })
    .eq("id", appRow.id);

  await serviceClient.from("audit_logs").insert({
    actor_id: adminProfile.id,
    action: "application_email_retried",
    entity_type: "job_application",
    entity_id: appRow.id,
    metadata: { email_status: result.status, attempts: result.attempts, error: result.error },
    ip_hash: ipHash,
  });

  return jsonResponse(
    { ok: result.status === "sent", emailStatus: result.status, error: result.error },
    result.status === "sent" ? 200 : 502,
    corsOrigin,
  );
});
