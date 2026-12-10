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
    <section className="min-h-[620px] bg-[#EAF4FB] pb-24 pt-40 text-[#162E3A]">
      <div className="container-main max-w-xl">
        <div className="editorial-card-shadow rounded-xl border border-[#162E3A]/10 bg-[#FFF9F4] p-8 sm:p-10">
          <p className="eyebrow text-[#B94B2B]">Newsletter Preferences</p>
          <h1 className="mt-4 font-serif text-4xl text-[#162E3A]">Unsubscribe from updates</h1>
          <p className="mt-4 text-sm leading-7 text-[#162E3A]/75">
            Confirm below to stop receiving newsletter updates from Solensa Enterprise.
          </p>

          {!token && status === "idle" && (
            <p role="alert" className="mt-6 border-l-2 border-[#B94B2B] pl-4 text-sm text-[#B94B2B]">
              No unsubscribe token was found in this link.
            </p>
          )}

          {token && status !== "done" && (
            <button
              type="button"
              disabled={status === "submitting"}
              onClick={() => void handleConfirm()}
              className="mt-6 rounded-xl bg-[#162E3A] px-6 py-4 text-sm font-semibold text-[#FBF7F3] transition hover:bg-[#B94B2B] disabled:opacity-60"
            >
              {status === "submitting" ? "Processing..." : "Confirm unsubscribe"}
            </button>
          )}

          {status === "done" && (
            <p role="status" className="mt-6 border-l-2 border-[#162E3A] pl-4 text-sm text-[#162E3A]">
              {message}
            </p>
          )}
          {status === "error" && (
            <p role="alert" className="mt-6 border-l-2 border-[#B94B2B] pl-4 text-sm text-[#B94B2B]">
              {message}
            </p>
          )}

          <Link
            href="/"
            className="mt-8 inline-block text-xs font-semibold uppercase tracking-[0.14em] text-[#B94B2B] underline underline-offset-4"
          >
            Return home
          </Link>
        </div>
      </div>
    </section>
  );
}
