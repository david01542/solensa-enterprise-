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
    <section className="min-h-[680px] bg-[#EAF4FB] pb-24 pt-40 text-[#162E3A]">
      <div className="container-main max-w-lg">
        <div className="editorial-card-shadow rounded-xl border border-[#162E3A]/10 bg-[#FFF9F4] p-8 sm:p-10">
          <p className="eyebrow flex items-center gap-2 text-[#B94B2B]">
            <Lock size={14} aria-hidden="true" />
            Administrator Access
          </p>
          <h1 className="mt-4 font-serif text-4xl text-[#162E3A]">Sign in to Solensa Admin</h1>
          <p className="mt-3 text-sm leading-7 text-[#162E3A]/72">
            Access is restricted to provisioned administrators. Public registration is disabled.
          </p>
          <form onSubmit={handleSubmit} className="mt-8 grid gap-5">
            <label className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B94B2B]">
              Administrator Email
              <input
                required
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-2 w-full rounded-lg border border-[#162E3A]/20 bg-white px-4 py-3 text-sm font-normal normal-case text-[#162E3A] outline-none focus:border-[#B94B2B]"
              />
            </label>
            <label className="text-xs font-semibold uppercase tracking-[0.12em] text-[#B94B2B]">
              Password
              <input
                required
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-2 w-full rounded-lg border border-[#162E3A]/20 bg-white px-4 py-3 text-sm font-normal normal-case text-[#162E3A] outline-none focus:border-[#B94B2B]"
              />
            </label>
            <button
              type="submit"
              disabled={loading}
              className="mt-2 rounded-xl bg-[#162E3A] px-6 py-4 text-sm font-semibold text-[#FBF7F3] transition hover:bg-[#B94B2B] disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
            {error && (
              <p role="alert" className="border-l-2 border-[#B94B2B] pl-4 text-sm text-[#B94B2B]">
                {error}
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
