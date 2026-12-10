import { getSupabaseConfig } from "@/lib/supabase-client";

export type ApiResult<T> = {
  ok: boolean;
  status: number;
  data?: T;
  error?: string;
  duplicate?: boolean;
  referenceCode?: string;
  fieldErrors?: Record<string, string[] | undefined>;
};

export function getFunctionsBaseUrl(): string | null {
  const custom = process.env.NEXT_PUBLIC_BACKEND_BASE_URL?.trim();
  if (custom) return custom.replace(/\/+$/, "");
  const cfg = getSupabaseConfig();
  return cfg ? `${cfg.url}/functions/v1` : null;
}

function getAuthHeaders(bearer?: string): Record<string, string> {
  const cfg = getSupabaseConfig();
  const headers: Record<string, string> = {};
  if (cfg?.anonKey) {
    headers.apikey = cfg.anonKey;
    headers.Authorization = `Bearer ${bearer ?? cfg.anonKey}`;
  } else if (bearer) {
    headers.Authorization = `Bearer ${bearer}`;
  }
  return headers;
}

export async function callPublicFunction<T>(
  functionName: string,
  payload: Record<string, unknown>,
): Promise<ApiResult<T>> {
  const baseUrl = getFunctionsBaseUrl();
  if (!baseUrl) {
    return {
      ok: false,
      status: 503,
      error: "Backend service is not configured for this environment yet.",
    };
  }

  try {
    const response = await fetch(`${baseUrl}/${functionName}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...getAuthHeaders(),
      },
      body: JSON.stringify(payload),
    });

    const parsed = (await response.json().catch(() => ({}))) as T & {
      ok?: boolean;
      error?: string;
      duplicate?: boolean;
      referenceCode?: string;
      fieldErrors?: Record<string, string[] | undefined>;
    };

    if (!response.ok) {
      return {
        ok: false,
        status: response.status,
        error: parsed.error || `Request failed (HTTP ${response.status}).`,
        duplicate: parsed.duplicate,
        referenceCode: parsed.referenceCode,
        fieldErrors: parsed.fieldErrors,
      };
    }

    return { ok: true, status: response.status, data: parsed };
  } catch {
    return {
      ok: false,
      status: 0,
      error: "Unable to reach the submission service. Please check your connection and try again.",
    };
  }
}

export async function callPublicMultipartFunction<T>(
  functionName: string,
  formData: FormData,
): Promise<ApiResult<T>> {
  const baseUrl = getFunctionsBaseUrl();
  if (!baseUrl) {
    return {
      ok: false,
      status: 503,
      error: "Backend service is not configured for this environment yet.",
    };
  }

  try {
    const response = await fetch(`${baseUrl}/${functionName}`, {
      method: "POST",
      headers: getAuthHeaders(),
      body: formData,
    });

    const parsed = (await response.json().catch(() => ({}))) as T & {
      error?: string;
      duplicate?: boolean;
      referenceCode?: string;
      fieldErrors?: Record<string, string[] | undefined>;
    };

    if (!response.ok) {
      return {
        ok: false,
        status: response.status,
        error: parsed.error || `Request failed (HTTP ${response.status}).`,
        duplicate: parsed.duplicate,
        referenceCode: parsed.referenceCode,
        fieldErrors: parsed.fieldErrors,
      };
    }

    return { ok: true, status: response.status, data: parsed };
  } catch {
    return {
      ok: false,
      status: 0,
      error: "Unable to reach the submission service. Please check your connection and try again.",
    };
  }
}

export async function fetchAdminCvUrl(
  applicationId: string,
  accessToken: string,
): Promise<ApiResult<{ signedUrl: string; filename: string; expiresIn: number }>> {
  const baseUrl = getFunctionsBaseUrl();
  if (!baseUrl) {
    return { ok: false, status: 503, error: "Backend service is not configured." };
  }

  try {
    const response = await fetch(
      `${baseUrl}/admin-cv-url?applicationId=${encodeURIComponent(applicationId)}`,
      {
        method: "GET",
        headers: getAuthHeaders(accessToken),
      },
    );
    const parsed = (await response.json().catch(() => ({}))) as {
      signedUrl?: string;
      filename?: string;
      expiresIn?: number;
      error?: string;
    };

    if (!response.ok || !parsed.signedUrl) {
      return {
        ok: false,
        status: response.status,
        error: parsed.error || "Could not generate CV download link.",
      };
    }

    return {
      ok: true,
      status: response.status,
      data: {
        signedUrl: parsed.signedUrl,
        filename: parsed.filename || "cv",
        expiresIn: parsed.expiresIn ?? 60,
      },
    };
  } catch {
    return { ok: false, status: 0, error: "Network error requesting secure CV link." };
  }
}

export async function retryAdminEmail(
  entityType: "inquiry" | "job_application",
  id: string,
  accessToken: string,
): Promise<ApiResult<{ emailStatus: string; error?: string | null }>> {
  const baseUrl = getFunctionsBaseUrl();
  if (!baseUrl) {
    return { ok: false, status: 503, error: "Backend service is not configured." };
  }

  try {
    const response = await fetch(`${baseUrl}/admin-retry-email`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...getAuthHeaders(accessToken),
      },
      body: JSON.stringify({ entityType, id }),
    });
    const parsed = (await response.json().catch(() => ({}))) as {
      emailStatus?: string;
      error?: string | null;
    };
    if (!response.ok) {
      return {
        ok: false,
        status: response.status,
        error: parsed.error || "Email retry failed.",
      };
    }
    return {
      ok: true,
      status: response.status,
      data: { emailStatus: parsed.emailStatus || "sent", error: parsed.error },
    };
  } catch {
    return { ok: false, status: 0, error: "Network error retrying notification email." };
  }
}
