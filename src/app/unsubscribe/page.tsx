"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { callPublicFunction } from "@/lib/api-client";

const emptySubscribe = () => () => {};
const getClientToken = () => new URLSearchParams(window.location.search).get("token")?.trim() || "";
const getServerToken = () => "";

export default function UnsubscribePage() {
  const token = useSyncExternalStore(emptySubscribe, getClientToken, getServerToken);
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleConfirm() {
    if (!token || status === "submitting") return;
    setStatus("submitting");
    setMessage("");
    const result = await callPublicFunction<{ ok: boolean; message?: string }>(
      "newsletter-unsubscribe",
      { token },
    );
    if (!result.ok) {
      setStatus("error");
      setMessage(result.error || "Could not process your unsubscribe request.");
      return;
    }
    setStatus("done");
    setMessage(result.data?.message || "You have been unsubscribed from Solensa Enterprise updates.");
  }

  return (
    <section className="min-h-[620px] bg-[var(--solensa-ice-silver)] pb-24 pt-40 text-[var(--solensa-obsidian)]">
      <div className="container-main max-w-xl">
        <div className="editorial-card-shadow rounded-xl border border-[var(--solensa-obsidian)]/10 bg-[var(--solensa-ice-silver)] p-8 sm:p-10">
          <p className="eyebrow text-[var(--solensa-gunmetal)]">Newsletter Preferences</p>
          <h1 className="mt-4 font-serif text-4xl text-[var(--solensa-obsidian)]">Unsubscribe from updates</h1>
          <p className="mt-4 text-sm leading-7 text-[var(--solensa-obsidian)]/75">
            Confirm below to stop receiving newsletter updates from Solensa Enterprise.
          </p>

          {!token && status === "idle" && (
            <p role="alert" className="mt-6 border-l-2 border-[var(--solensa-gunmetal)] pl-4 text-sm text-[var(--solensa-gunmetal)]">
              No unsubscribe token was found in this link.
            </p>
          )}

          {token && status !== "done" && (
            <button
              type="button"
              disabled={status === "submitting"}
              onClick={() => void handleConfirm()}
              className="mt-6 rounded-xl bg-[var(--solensa-obsidian)] px-6 py-4 text-sm font-semibold text-[var(--solensa-white)] transition hover:bg-[var(--solensa-gunmetal)] disabled:opacity-60"
            >
              {status === "submitting" ? "Processing..." : "Confirm unsubscribe"}
            </button>
          )}

          {status === "done" && (
            <p role="status" className="mt-6 border-l-2 border-[var(--solensa-obsidian)] pl-4 text-sm text-[var(--solensa-obsidian)]">
              {message}
            </p>
          )}
          {status === "error" && (
            <p role="alert" className="mt-6 border-l-2 border-[var(--solensa-gunmetal)] pl-4 text-sm text-[var(--solensa-gunmetal)]">
              {message}
            </p>
          )}

          <Link
            href="/"
            className="mt-8 inline-block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--solensa-gunmetal)] underline underline-offset-4"
          >
            Return home
          </Link>
        </div>
      </div>
    </section>
  );
}
