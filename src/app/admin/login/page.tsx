"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock } from "lucide-react";
import { getSupabaseBrowserClient } from "@/lib/supabase-client";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setError("Authentication backend is not configured for this environment.");
      return;
    }

    setLoading(true);
    try {
      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email: email.trim().toLowerCase(),
        password,
      });

      if (signInError || !data.user) {
        setError(signInError?.message || "Invalid administrator credentials.");
        return;
      }

      const { data: profile, error: profileError } = await supabase
        .from("admin_profiles")
        .select("id, is_active")
        .eq("id", data.user.id)
        .maybeSingle();

      if (profileError || !profile || !profile.is_active) {
        await supabase.auth.signOut();
        setError("Your account does not have an active administrator profile.");
        return;
      }

      router.push("/admin/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not complete sign in.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="min-h-[680px] bg-[var(--solensa-ice-silver)] pb-24 pt-40 text-[var(--solensa-obsidian)]">
      <div className="container-main max-w-lg">
        <div className="editorial-card-shadow rounded-xl border border-[var(--solensa-obsidian)]/10 bg-[var(--solensa-ice-silver)] p-8 sm:p-10">
          <p className="eyebrow flex items-center gap-2 text-[var(--solensa-gunmetal)]">
            <Lock size={14} aria-hidden="true" />
            Administrator Access
          </p>
          <h1 className="mt-4 font-serif text-4xl text-[var(--solensa-obsidian)]">Sign in to Solensa Admin</h1>
          <p className="mt-3 text-sm leading-7 text-[var(--solensa-obsidian)]/72">
            Access is restricted to provisioned administrators. Public registration is disabled.
          </p>
          <form onSubmit={handleSubmit} className="mt-8 grid gap-5">
            <label className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--solensa-gunmetal)]">
              Administrator Email
              <input
                required
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-2 w-full rounded-lg border border-[var(--solensa-obsidian)]/20 bg-white px-4 py-3 text-sm font-normal normal-case text-[var(--solensa-obsidian)] outline-none focus:border-[var(--solensa-gunmetal)]"
              />
            </label>
            <label className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--solensa-gunmetal)]">
              Password
              <input
                required
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-2 w-full rounded-lg border border-[var(--solensa-obsidian)]/20 bg-white px-4 py-3 text-sm font-normal normal-case text-[var(--solensa-obsidian)] outline-none focus:border-[var(--solensa-gunmetal)]"
              />
            </label>
            <button
              type="submit"
              disabled={loading}
              className="mt-2 rounded-xl bg-[var(--solensa-obsidian)] px-6 py-4 text-sm font-semibold text-[var(--solensa-white)] transition hover:bg-[var(--solensa-gunmetal)] disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
            {error && (
              <p role="alert" className="border-l-2 border-red-700 pl-4 text-sm text-red-800">
                {error}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
