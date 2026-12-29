import { handlePreflight, jsonResponse, resolveCorsOrigin } from "../_shared/cors.ts";
import { validateEdgeEnv } from "../_shared/env.ts";
import { createServiceClient } from "../_shared/supabase.ts";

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

  const envStatus = validateEdgeEnv();
  let dbHealthy = false;
  let storageHealthy = false;

  if (envStatus.ok) {
    try {
      const supabase = createServiceClient();
      const [dbProbe, bucketProbe] = await Promise.all([
        supabase.from("inquiries").select("id", { count: "exact", head: true }),
        supabase.storage.getBucket("career-cvs"),
      ]);
      dbHealthy = !dbProbe.error;
      storageHealthy = !bucketProbe.error && bucketProbe.data?.public === false;
    } catch {
      dbHealthy = false;
      storageHealthy = false;
    }
  }

  const emailConfigured = Boolean(Deno.env.get("RESEND_API_KEY")?.trim());
  const turnstileConfigured =
    Deno.env.get("TURNSTILE_ENABLED")?.trim().toLowerCase() === "false" ||
    Boolean(Deno.env.get("TURNSTILE_SECRET_KEY")?.trim());
  const healthy =
    envStatus.ok && dbHealthy && storageHealthy && emailConfigured && turnstileConfigured;

  return jsonResponse(
    {
      ok: healthy,
      status: healthy ? "healthy" : "degraded",
      checks: {
        env: envStatus.ok,
        database: dbHealthy,
        privateStorage: storageHealthy,
        emailConfigured,
        turnstileConfigured,
      },
      timestamp: new Date().toISOString(),
    },
    healthy ? 200 : 503,
    corsOrigin,
    "GET, OPTIONS",
  );
});
