import { z } from "zod";

const publicEnvSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z
    .string()
    .trim()
    .url()
    .refine(
      (u) => u.startsWith("https://") || u.startsWith("http://127.0.0.1") || u.startsWith("http://localhost"),
      "NEXT_PUBLIC_SUPABASE_URL must use https:// (or localhost for local development).",
    ),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().trim().min(10),
  NEXT_PUBLIC_TURNSTILE_SITE_KEY: z.string().trim().optional(),
  NEXT_PUBLIC_SITE_URL: z.string().trim().url().optional(),
  NEXT_PUBLIC_BACKEND_BASE_URL: z.string().trim().url().optional(),
});

export type PublicRuntimeEnv = {
  configured: boolean;
  supabaseUrl: string | null;
  supabaseAnonKey: string | null;
  turnstileSiteKey: string | null;
  siteUrl: string;
  backendBaseUrl: string | null;
  configError: string | null;
};

export function readPublicEnv(): PublicRuntimeEnv {
  const raw = {
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    NEXT_PUBLIC_TURNSTILE_SITE_KEY: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY,
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
    NEXT_PUBLIC_BACKEND_BASE_URL: process.env.NEXT_PUBLIC_BACKEND_BASE_URL,
  };

  if (!raw.NEXT_PUBLIC_SUPABASE_URL && !raw.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    return {
      configured: false,
      supabaseUrl: null,
      supabaseAnonKey: null,
      turnstileSiteKey: raw.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() || null,
      siteUrl: raw.NEXT_PUBLIC_SITE_URL?.trim() || "https://solensaenterprise.com",
      backendBaseUrl: raw.NEXT_PUBLIC_BACKEND_BASE_URL?.trim() || null,
      configError: "Supabase public environment variables (NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY) are not configured.",
    };
  }

  const parsed = publicEnvSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      configured: false,
      supabaseUrl: null,
      supabaseAnonKey: null,
      turnstileSiteKey: raw.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() || null,
      siteUrl: "https://solensaenterprise.com",
      backendBaseUrl: null,
      configError: `Invalid public environment configuration: ${parsed.error.issues[0]?.message || "check NEXT_PUBLIC_* variables."}`,
    };
  }

  return {
    configured: true,
    supabaseUrl: parsed.data.NEXT_PUBLIC_SUPABASE_URL.replace(/\/+$/, ""),
    supabaseAnonKey: parsed.data.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    turnstileSiteKey: parsed.data.NEXT_PUBLIC_TURNSTILE_SITE_KEY || null,
    siteUrl: (parsed.data.NEXT_PUBLIC_SITE_URL || "https://solensaenterprise.com").replace(/\/+$/, ""),
    backendBaseUrl: parsed.data.NEXT_PUBLIC_BACKEND_BASE_URL?.replace(/\/+$/, "") || null,
    configError: null,
  };
}
