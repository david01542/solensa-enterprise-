import { handlePreflight, jsonResponse, resolveCorsOrigin } from "../_shared/cors.ts";
import { extractClientIp, hashClientIp } from "../_shared/crypto.ts";
import { getRequiredIpSalt } from "../_shared/env.ts";
import { createAnonClientWithJwt, createServiceClient } from "../_shared/supabase.ts";

Deno.serve(async (request: Request) => {
  const allowedOrigins = Deno.env.get("ALLOWED_ORIGINS");
  const preflight = handlePreflight(request, allowedOrigins, "GET, OPTIONS");
  if (preflight) return preflight;

  const corsOrigin = resolveCorsOrigin(request, allowedOrigins);
  if (request.headers.get("origin") && !corsOrigin) {
    return jsonResponse({ ok: false, error: "Origin not permitted." }, 403, null, "GET, OPTIONS");
  }
  if (request.method !== "GET") {
    return jsonResponse({ ok: false, error: "Method not allowed." }, 405, corsOrigin, "GET, OPTIONS");
  }

  const authHeader = request.headers.get("authorization") || "";
  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  if (!match) {
    return jsonResponse({ ok: false, error: "Authentication required." }, 401, corsOrigin, "GET, OPTIONS");
  }

  const jwt = match[1].trim();
  const userClient = createAnonClientWithJwt(jwt);
  const { data: userData, error: userError } = await userClient.auth.getUser();
  if (userError || !userData?.user) {
    return jsonResponse({ ok: false, error: "Invalid or expired session." }, 401, corsOrigin, "GET, OPTIONS");
  }

  const serviceClient = createServiceClient();
  const { data: adminProfile, error: profileError } = await serviceClient
    .from("admin_profiles")
    .select("id, is_active, role")
    .eq("id", userData.user.id)
    .maybeSingle();

  if (profileError || !adminProfile || !adminProfile.is_active) {
    return jsonResponse({ ok: false, error: "Administrator access denied." }, 403, corsOrigin, "GET, OPTIONS");
  }

  const url = new URL(request.url);
  const applicationId = url.searchParams.get("applicationId")?.trim();
  if (!applicationId || !/^[0-9a-f-]{36}$/i.test(applicationId)) {
    return jsonResponse({ ok: false, error: "Valid applicationId is required." }, 400, corsOrigin, "GET, OPTIONS");
  }

  const { data: appRow, error: appError } = await serviceClient
    .from("job_applications")
    .select("id, cv_storage_path, cv_filename")
    .eq("id", applicationId)
    .maybeSingle();

  if (appError || !appRow) {
    return jsonResponse({ ok: false, error: "Application not found." }, 404, corsOrigin, "GET, OPTIONS");
  }

  const { data: signedData, error: signedError } = await serviceClient.storage
    .from("career-cvs")
    .createSignedUrl(appRow.cv_storage_path, 60, { download: appRow.cv_filename });

  if (signedError || !signedData?.signedUrl) {
    return jsonResponse({ ok: false, error: "Could not generate CV download link." }, 500, corsOrigin, "GET, OPTIONS");
  }

  const saltCheck = getRequiredIpSalt();
  const ipSalt = saltCheck.ok ? saltCheck.salt : "solensa-admin-fallback";
  const ipHash = await hashClientIp(extractClientIp(request), ipSalt);

  await serviceClient.from("audit_logs").insert({
    actor_id: adminProfile.id,
    action: "cv_signed_url_issued",
    entity_type: "storage_cv",
    entity_id: appRow.id,
    metadata: { filename: appRow.cv_filename, expires_in: 60 },
    ip_hash: ipHash,
  });

  return jsonResponse(
    {
      ok: true,
      signedUrl: signedData.signedUrl,
      filename: appRow.cv_filename,
      expiresIn: 60,
    },
    200,
    corsOrigin,
    "GET, OPTIONS",
  );
});
