const DEFAULT_ALLOWED_ORIGINS = [
  "https://solensaenterprise.com",
  "https://www.solensaenterprise.com",
  "http://localhost:3000",
  "http://127.0.0.1:3000",
];

export function parseAllowedOrigins(raw?: string): string[] {
  if (!raw || !raw.trim()) return DEFAULT_ALLOWED_ORIGINS;
  return raw
    .split(",")
    .map((entry) => entry.trim().replace(/\/+$/, ""))
    .filter(Boolean);
}

export function resolveCorsOrigin(request: Request, allowedOriginsRaw?: string): string | null {
  const origin = request.headers.get("origin")?.trim().replace(/\/+$/, "");
  if (!origin) return null;
  const allowed = parseAllowedOrigins(allowedOriginsRaw);
  return allowed.includes(origin) ? origin : null;
}

export function buildCorsHeaders(
  origin: string | null,
  methods = "POST, OPTIONS",
): Record<string, string> {
  const headers: Record<string, string> = {
    "Access-Control-Allow-Methods": methods,
    "Access-Control-Allow-Headers":
      "authorization, x-client-info, apikey, content-type, x-supabase-api-version, prefer, accept-profile, content-profile",
    "Access-Control-Max-Age": "86400",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "no-referrer",
    "Cache-Control": "no-store",
    Vary: "Origin",
  };
  if (origin) {
    headers["Access-Control-Allow-Origin"] = origin;
  }
  return headers;
}

export function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  origin: string | null,
  methods = "POST, OPTIONS",
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...buildCorsHeaders(origin, methods),
    },
  });
}

export function handlePreflight(
  request: Request,
  allowedOriginsRaw?: string,
  methods = "POST, OPTIONS",
): Response | null {
  if (request.method !== "OPTIONS") return null;
  const origin = resolveCorsOrigin(request, allowedOriginsRaw);
  if (request.headers.get("origin") && !origin) {
    return new Response(JSON.stringify({ error: "Origin not allowed." }), {
      status: 403,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "X-Content-Type-Options": "nosniff",
        Vary: "Origin",
      },
    });
  }
  return new Response(null, { status: 204, headers: buildCorsHeaders(origin, methods) });
}
