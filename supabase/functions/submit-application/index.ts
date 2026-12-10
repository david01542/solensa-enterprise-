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
import { applicationFieldsSchema, validateCvBytes } from "../_shared/validation.ts";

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

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return jsonResponse({ ok: false, error: "Expected multipart form data." }, 400, corsOrigin);
  }

  const rawFields = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    position: String(formData.get("position") ?? ""),
    experience: String(formData.get("experience") ?? ""),
    linkedin: String(formData.get("linkedin") ?? ""),
    turnstileToken: String(formData.get("turnstileToken") ?? ""),
    website: String(formData.get("website") ?? ""),
  };

  const parsed = applicationFieldsSchema.safeParse(rawFields);
  if (!parsed.success) {
    return jsonResponse(
      {
        ok: false,
        error: "Please check your application details and try again.",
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

  const cvFile = formData.get("cv");
  if (!(cvFile instanceof File)) {
    return jsonResponse({ ok: false, error: "Please attach your CV (PDF, DOC, or DOCX)." }, 400, corsOrigin);
  }

  const cvBytes = new Uint8Array(await cvFile.arrayBuffer());
  const cvCheck = validateCvBytes(cvFile.name, cvFile.type, cvBytes);
  if (!cvCheck.ok) {
    return jsonResponse({ ok: false, error: cvCheck.error }, 400, corsOrigin);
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

  // Atomic rate limit: max 3 applications per 30 minutes per IP hash
  const { data: allowed, error: rateError } = await supabase.rpc("consume_rate_limit", {
    p_key: `application:${ipHash}`,
    p_window_seconds: 1800,
    p_max_requests: 3,
  });

  if (rateError) {
    return jsonResponse({ ok: false, error: "Unable to verify submission limits." }, 500, corsOrigin);
  }
  if (!allowed) {
    return jsonResponse(
      { ok: false, error: "Too many application attempts. Please try again later." },
      429,
      corsOrigin,
    );
  }

  const now = new Date();
  const yyyy = String(now.getUTCFullYear());
  const mm = String(now.getUTCMonth() + 1).padStart(2, "0");
  const objectUuid = crypto.randomUUID();
  const storagePath = `applications/${yyyy}/${mm}/${objectUuid}.${cvCheck.ext}`;

  const { error: uploadError } = await supabase.storage
    .from("career-cvs")
    .upload(storagePath, cvBytes, {
      contentType: cvCheck.mime,
      upsert: false,
    });

  if (uploadError) {
    return jsonResponse({ ok: false, error: "Could not upload CV securely." }, 500, corsOrigin);
  }

  const fingerprint = await sha256Hex(
    [data.email, data.position.toLowerCase(), data.experience.toLowerCase().slice(0, 200)].join("|"),
  );
  const referenceCode = generateReferenceCode("APP");

  const { data: rpcRows, error: dbError } = await supabase.rpc("submit_application_atomic", {
    p_reference_code: referenceCode,
    p_applicant_name: data.name,
    p_applicant_email: data.email,
    p_position: data.position,
    p_experience_summary: data.experience,
    p_linkedin_url: data.linkedin || null,
    p_cv_storage_path: storagePath,
    p_cv_filename: cvFile.name.slice(0, 255),
    p_cv_mime_type: cvCheck.mime,
    p_cv_size_bytes: cvBytes.byteLength,
    p_submission_fingerprint: fingerprint,
    p_ip_hash: ipHash,
    p_dedupe_seconds: 600,
  });

  if (dbError || !Array.isArray(rpcRows) || rpcRows.length === 0) {
    await supabase.storage.from("career-cvs").remove([storagePath]);
    return jsonResponse({ ok: false, error: "Could not save your application." }, 500, corsOrigin);
  }

  const saved = rpcRows[0] as { id: string; reference_code: string; is_duplicate: boolean };
  if (saved.is_duplicate) {
    await supabase.storage.from("career-cvs").remove([storagePath]);
    return jsonResponse(
      {
        ok: false,
        duplicate: true,
        referenceCode: saved.reference_code,
        error: `A matching application (${saved.reference_code}) was already received recently.`,
      },
      409,
      corsOrigin,
    );
  }

  const adminEmail = getAdminNotificationEmail();
  const adminResult = await sendResendEmail({
    to: adminEmail,
    replyTo: data.email,
    subject: `[Solensa Careers ${saved.reference_code}] ${data.position} — ${data.name}`,
    html: `
      <h2>New Solensa Enterprise Job Application</h2>
      <p><strong>Reference:</strong> ${saved.reference_code}</p>
      <p><strong>Applicant:</strong> ${escapeHtml(data.name)}</p>
      <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
      <p><strong>Position:</strong> ${escapeHtml(data.position)}</p>
      <p><strong>LinkedIn:</strong> ${escapeHtml(data.linkedin || "—")}</p>
      <p><strong>CV File:</strong> ${escapeHtml(cvFile.name)} (${Math.round(cvBytes.byteLength / 1024)} KB — private in career-cvs bucket)</p>
      <p><strong>Experience:</strong><br />${escapeHtml(data.experience).replaceAll("\n", "<br />")}</p>
      <p>Sign in to the protected Solensa Admin Dashboard to review and download the CV securely.</p>
    `,
  });

  let applicantConfirmationSent = false;
  if (isDomainVerifiedForVisitorEmail()) {
    const visitorResult = await sendResendEmail({
      to: data.email,
      subject: `Application received (${saved.reference_code}) — Solensa Enterprise`,
      html: `
        <p>Hello ${escapeHtml(data.name)},</p>
        <p>Thank you for applying for <strong>${escapeHtml(data.position)}</strong> at Solensa Enterprise.</p>
        <p>Your application reference is <strong>${saved.reference_code}</strong>.</p>
        <p>— Solensa Enterprise</p>
      `,
    });
    applicantConfirmationSent = visitorResult.status === "sent";
  }

  await supabase
    .from("job_applications")
    .update({
      email_status: adminResult.status,
      email_provider_id: adminResult.providerId,
      email_error: adminResult.error,
    })
    .eq("id", saved.id);

  await supabase.from("audit_logs").insert({
    action: adminResult.status === "sent" ? "application_email_sent" : "application_email_failed",
    entity_type: "job_application",
    entity_id: saved.id,
    metadata: {
      email_status: adminResult.status,
      provider_id: adminResult.providerId,
      error: adminResult.error,
      applicant_confirmation_sent: applicantConfirmationSent,
    },
    ip_hash: ipHash,
  });

  return jsonResponse(
    {
      ok: true,
      referenceCode: saved.reference_code,
      status: "new",
      emailStatus: adminResult.status,
      applicantConfirmationSent,
    },
    201,
    corsOrigin,
  );
});
