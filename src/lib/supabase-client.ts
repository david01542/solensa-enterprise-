"use client";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { readPublicEnv } from "@/lib/env";

let browserClient: SupabaseClient | null = null;

export function getSupabaseConfig(): { url: string; anonKey: string; error: string | null } | null {
  const env = readPublicEnv();
  if (!env.configured || !env.supabaseUrl || !env.supabaseAnonKey) return null;
  return { url: env.supabaseUrl, anonKey: env.supabaseAnonKey, error: env.configError };
}

export function getSupabaseConfigError(): string | null {
  return readPublicEnv().configError;
}

export function getSupabaseBrowserClient(): SupabaseClient | null {
  const cfg = getSupabaseConfig();
  if (!cfg) return null;
  if (!browserClient) {
    browserClient = createClient(cfg.url, cfg.anonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: false,
      },
    });
  }
  return browserClient;
}
