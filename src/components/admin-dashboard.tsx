"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  Download,
  LogOut,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import { getSupabaseBrowserClient } from "@/lib/supabase-client";
import { fetchAdminCvUrl, retryAdminEmail } from "@/lib/api-client";

type AdminProfile = {
  id: string;
  email: string;
  full_name: string;
  role: "super_admin" | "admin" | "reviewer";
  is_active: boolean;
};

type InquiryRow = {
  id: string;
  reference_code: string;
  inquiry_kind: "general" | "country";
  full_name: string;
  email: string;
  company: string | null;
  phone: string | null;
  inquiry_type: string | null;
  market_slug: string | null;
  service_category: string | null;
  service_slug: string | null;
  message: string;
  requirements: string | null;
  status: "new" | "in_review" | "responded" | "archived";
  email_status: "pending" | "sent" | "failed" | "skipped";
  email_error: string | null;
  created_at: string;
};

type ApplicationRow = {
  id: string;
  reference_code: string;
  applicant_name: string;
  applicant_email: string;
  position: string;
  experience_summary: string;
  linkedin_url: string | null;
  cv_filename: string;
  cv_size_bytes: number;
  status: "new" | "shortlisted" | "rejected" | "archived";
  email_status: "pending" | "sent" | "failed" | "skipped";
  email_error: string | null;
  created_at: string;
};

type SubscriberRow = {
  id: string;
  email: string;
  status: "subscribed" | "unsubscribed";
  consent_source: string;
  consent_at: string;
  email_status: "pending" | "sent" | "failed" | "skipped";
  subscribed_at: string;
  unsubscribed_at: string | null;
};

type AuditRow = {
  id: string;
  action: string;
  entity_type: string;
  entity_id: string | null;
  metadata: Record<string, unknown>;
  created_at: string;
};

type TabKey = "inquiries" | "applications" | "subscribers" | "audit";

export function AdminDashboard() {
  const router = useRouter();
  const [authState, setAuthState] = useState<"loading" | "unauthenticated" | "unauthorized" | "ready">(
    "loading",
  );
  const [admin, setAdmin] = useState<AdminProfile | null>(null);
  const [accessToken, setAccessToken] = useState<string>("");
  const [tab, setTab] = useState<TabKey>("inquiries");
  const [inquiries, setInquiries] = useState<InquiryRow[]>([]);
  const [applications, setApplications] = useState<ApplicationRow[]>([]);
  const [subscribers, setSubscribers] = useState<SubscriberRow[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditRow[]>([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [kindFilter, setKindFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [feedback, setFeedback] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setAuthState("unauthorized");
      return;
    }

    const { data: sessionData } = await supabase.auth.getSession();
    const session = sessionData.session;
    if (!session) {
      setAuthState("unauthenticated");
      return;
    }

    const { data: profile, error: profileErr } = await supabase
      .from("admin_profiles")
      .select("id, email, full_name, role, is_active")
      .eq("id", session.user.id)
      .maybeSingle();

    if (profileErr || !profile || !profile.is_active) {
      await supabase.auth.signOut();
      setAuthState("unauthorized");
      return;
    }

    setAdmin(profile as AdminProfile);
    setAccessToken(session.access_token);
    setAuthState("ready");

    const [inqRes, appRes, subRes, audRes] = await Promise.all([
      supabase.from("inquiries").select("*").order("created_at", { ascending: false }).limit(200),
      supabase
        .from("job_applications")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(200),
      supabase
        .from("newsletter_subscribers")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(200),
      supabase
        .from("audit_logs")
        .select("id, action, entity_type, entity_id, metadata, created_at")
        .order("created_at", { ascending: false })
        .limit(100),
    ]);

    if (inqRes.data) setInquiries(inqRes.data as InquiryRow[]);
    if (appRes.data) setApplications(appRes.data as ApplicationRow[]);
    if (subRes.data) setSubscribers(subRes.data as SubscriberRow[]);
    if (audRes.data) setAuditLogs(audRes.data as AuditRow[]);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadData();
    }, 0);
    return () => window.clearTimeout(timer);
  }, [loadData]);

  async function handleSignOut() {
    const supabase = getSupabaseBrowserClient();
    await supabase?.auth.signOut();
    router.push("/admin/login");
  }

  async function updateInquiryStatus(id: string, nextStatus: InquiryRow["status"]) {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;
    setBusyId(id);
    setFeedback("");
    const { error } = await supabase.from("inquiries").update({ status: nextStatus }).eq("id", id);
    setBusyId(null);
    if (error) {
      setFeedback(`Could not update inquiry: ${error.message}`);
      return;
    }
    setInquiries((prev) => prev.map((row) => (row.id === id ? { ...row, status: nextStatus } : row)));
    setFeedback("Inquiry status updated.");
  }

  async function updateApplicationStatus(id: string, nextStatus: ApplicationRow["status"]) {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;
    setBusyId(id);
    setFeedback("");
    const { error } = await supabase
      .from("job_applications")
      .update({ status: nextStatus })
      .eq("id", id);
    setBusyId(null);
    if (error) {
      setFeedback(`Could not update application: ${error.message}`);
      return;
    }
    setApplications((prev) =>
      prev.map((row) => (row.id === id ? { ...row, status: nextStatus } : row)),
    );
    setFeedback("Application status updated.");
  }

  async function updateSubscriberStatus(id: string, nextStatus: SubscriberRow["status"]) {
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;
    setBusyId(id);
    setFeedback("");
    const { error } = await supabase
      .from("newsletter_subscribers")
      .update({ status: nextStatus })
      .eq("id", id);
    setBusyId(null);
    if (error) {
      setFeedback(`Could not update subscriber: ${error.message}`);
      return;
    }
    setSubscribers((prev) =>
      prev.map((row) => (row.id === id ? { ...row, status: nextStatus } : row)),
    );
    setFeedback("Subscriber status updated.");
  }

  async function handleDownloadCv(applicationId: string) {
    setBusyId(applicationId);
    setFeedback("");
    const result = await fetchAdminCvUrl(applicationId, accessToken);
    setBusyId(null);
    if (!result.ok || !result.data?.signedUrl) {
      setFeedback(result.error || "Could not generate CV download link.");
      return;
    }
    window.open(result.data.signedUrl, "_blank", "noopener,noreferrer");
  }

  async function handleRetryEmail(entityType: "inquiry" | "job_application", id: string) {
    setBusyId(id);
    setFeedback("");
    const result = await retryAdminEmail(entityType, id, accessToken);
    setBusyId(null);
    if (!result.ok) {
      setFeedback(result.error || "Could not retry email notification.");
      return;
    }
    if (entityType === "inquiry") {
      setInquiries((prev) =>
        prev.map((row) =>
          row.id === id ? { ...row, email_status: "sent", email_error: null } : row,
        ),
      );
    } else {
      setApplications((prev) =>
        prev.map((row) =>
          row.id === id ? { ...row, email_status: "sent", email_error: null } : row,
        ),
      );
    }
    setFeedback("Notification email resent successfully.");
  }

  const filteredInquiries = useMemo(() => {
    const q = search.trim().toLowerCase();
    return inquiries.filter((row) => {
      if (statusFilter !== "all" && row.status !== statusFilter) return false;
      if (kindFilter !== "all" && row.inquiry_kind !== kindFilter) return false;
      if (!q) return true;
      return (
        row.reference_code.toLowerCase().includes(q) ||
        row.full_name.toLowerCase().includes(q) ||
        row.email.toLowerCase().includes(q) ||
        (row.market_slug || "").toLowerCase().includes(q) ||
        row.message.toLowerCase().includes(q)
      );
    });
  }, [inquiries, statusFilter, kindFilter, search]);

  const failedNotifications = useMemo(
    () =>
      inquiries.filter((i) => i.email_status === "failed").length +
      applications.filter((a) => a.email_status === "failed").length,
    [inquiries, applications],
  );

  if (authState === "loading") {
    return (
      <section className="min-h-[600px] bg-[var(--solensa-ice-silver)] pb-24 pt-40 text-[var(--solensa-obsidian)]">
        <div className="container-main max-w-4xl">
          <h1 className="display text-4xl sm:text-5xl">Solensa Admin Operations</h1>
          <p className="mt-4 text-sm text-[var(--solensa-obsidian)]/72">Verifying administrator session...</p>
        </div>
      </section>
    );
  }

  if (authState === "unauthenticated" || authState === "unauthorized") {
    return (
      <section className="min-h-[640px] bg-[var(--solensa-ice-silver)] pb-24 pt-40 text-[var(--solensa-obsidian)]">
        <div className="container-main max-w-xl">
          <div className="editorial-card-shadow rounded-xl border border-[var(--solensa-obsidian)]/10 bg-[var(--solensa-ice-silver)] p-8 sm:p-10">
            <p className="eyebrow text-[var(--solensa-gunmetal)]">Protected Workspace</p>
            <h1 className="mt-4 font-serif text-4xl text-[var(--solensa-obsidian)]">
              Administrator authentication required
            </h1>
            <p className="mt-4 text-sm leading-7 text-[var(--solensa-obsidian)]/75">
              {authState === "unauthorized"
                ? "Your account does not have an active administrator profile, or Supabase environment credentials are not configured."
                : "Sign in with your authorized Solensa administrator credentials to inspect inquiries, applications, and subscribers."}
            </p>
            <Link
              href="/admin/login"
              className="mt-7 inline-flex items-center gap-3 rounded-xl bg-[var(--solensa-obsidian)] px-6 py-4 text-sm font-semibold text-[var(--solensa-white)] transition hover:bg-[var(--solensa-gunmetal)]"
            >
              Go to Admin Sign In
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section className="bg-[var(--solensa-obsidian)] pb-14 pt-36 text-[var(--solensa-white)]">
        <div className="container-main flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow flex items-center gap-2 text-[var(--solensa-platinum)]">
              <ShieldCheck size={14} aria-hidden="true" />
              Protected Admin Dashboard · {admin?.role}
            </p>
            <h1 className="display mt-4 text-4xl sm:text-6xl">Solensa Admin Operations</h1>
            <p className="mt-3 text-sm text-[var(--solensa-white)]/72">
              Signed in as {admin?.full_name} ({admin?.email})
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => void loadData()}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--solensa-white)]/25 px-4 py-3 text-xs font-semibold transition hover:border-[var(--solensa-platinum)] hover:text-[var(--solensa-platinum)]"
            >
              <RefreshCw size={14} aria-hidden="true" />
              Refresh
            </button>
            <button
              type="button"
              onClick={() => void handleSignOut()}
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--solensa-platinum)] px-5 py-3 text-xs font-semibold text-[var(--solensa-obsidian)] transition hover:bg-[var(--solensa-white)]"
            >
              <LogOut size={14} aria-hidden="true" />
              Sign out
            </button>
          </div>
        </div>
      </section>

      <section className="bg-[var(--solensa-ice-silver)] py-12 text-[var(--solensa-obsidian)]">
        <div className="container-main">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="editorial-card-shadow rounded-xl bg-[var(--solensa-ice-silver)] p-6">
              <p className="eyebrow text-[var(--solensa-gunmetal)]">Inquiries</p>
              <p className="mt-4 font-serif text-4xl">{inquiries.length}</p>
            </div>
            <div className="editorial-card-shadow rounded-xl bg-[var(--solensa-ice-silver)] p-6">
              <p className="eyebrow text-[var(--solensa-gunmetal)]">Job Applications</p>
              <p className="mt-4 font-serif text-4xl">{applications.length}</p>
            </div>
            <div className="editorial-card-shadow rounded-xl bg-[var(--solensa-ice-silver)] p-6">
              <p className="eyebrow text-[var(--solensa-gunmetal)]">Subscribers</p>
              <p className="mt-4 font-serif text-4xl">
                {subscribers.filter((s) => s.status === "subscribed").length}
              </p>
            </div>
            <div className="editorial-card-shadow rounded-xl bg-[var(--solensa-obsidian)] p-6 text-[var(--solensa-white)]">
              <p className="eyebrow text-red-300">Failed Email Alerts</p>
              <p className="mt-4 flex items-center gap-3 font-serif text-4xl">
                {failedNotifications}
                {failedNotifications > 0 && (
                  <AlertTriangle size={22} className="text-red-300" aria-hidden="true" />
                )}
              </p>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Admin sections"
            className="mt-10 flex flex-wrap gap-3 border-b border-[var(--solensa-obsidian)]/15 pb-4"
          >
            {(
              [
                ["inquiries", `Inquiries (${inquiries.length})`],
                ["applications", `Applications (${applications.length})`],
                ["subscribers", `Subscribers (${subscribers.length})`],
                ["audit", `Audit Log (${auditLogs.length})`],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={tab === key}
                onClick={() => setTab(key)}
                className={`rounded-lg px-4 py-2.5 text-xs font-bold transition ${
                  tab === key
                    ? "bg-[var(--solensa-obsidian)] text-[var(--solensa-white)]"
                    : "border border-[var(--solensa-obsidian)]/15 bg-[var(--solensa-ice-silver)] text-[var(--solensa-obsidian)] hover:border-[var(--solensa-gunmetal)]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {feedback && (
            <p
              role="status"
              className="mt-5 rounded-lg border-l-4 border-[var(--solensa-gunmetal)] bg-[var(--solensa-ice-silver)] px-4 py-3 text-sm text-[var(--solensa-obsidian)]"
            >
              {feedback}
            </p>
          )}

          {tab === "inquiries" && (
            <div className="mt-8 space-y-6">
              <div className="grid gap-4 rounded-xl bg-[var(--solensa-ice-silver)] p-5 shadow-sm md:grid-cols-3">
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search reference, name, email, message..."
                  aria-label="Search inquiries"
                  className="rounded-lg border border-[var(--solensa-obsidian)]/20 px-4 py-2.5 text-sm outline-none focus:border-[var(--solensa-gunmetal)]"
                />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  aria-label="Filter by status"
                  className="rounded-lg border border-[var(--solensa-obsidian)]/20 px-4 py-2.5 text-sm outline-none focus:border-[var(--solensa-gunmetal)]"
                >
                  <option value="all">All statuses</option>
                  <option value="new">New</option>
                  <option value="in_review">In review</option>
                  <option value="responded">Responded</option>
                  <option value="archived">Archived</option>
                </select>
                <select
                  value={kindFilter}
                  onChange={(e) => setKindFilter(e.target.value)}
                  aria-label="Filter by inquiry kind"
                  className="rounded-lg border border-[var(--solensa-obsidian)]/20 px-4 py-2.5 text-sm outline-none focus:border-[var(--solensa-gunmetal)]"
                >
                  <option value="all">All inquiry types</option>
                  <option value="general">General</option>
                  <option value="country">Market / Country</option>
                </select>
              </div>

              <div className="space-y-4">
                {filteredInquiries.map((item) => (
                  <article
                    key={item.id}
                    className="editorial-card-shadow rounded-xl border border-[var(--solensa-obsidian)]/8 bg-[var(--solensa-ice-silver)] p-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-bold tracking-[0.14em] text-[var(--solensa-gunmetal)]">
                          {item.reference_code} · {item.inquiry_kind.toUpperCase()}
                          {item.market_slug ? ` · ${item.market_slug}` : ""}
                        </p>
                        <h2 className="mt-2 font-serif text-2xl text-[var(--solensa-obsidian)]">
                          {item.full_name}{" "}
                          <span className="text-base font-normal text-[var(--solensa-obsidian)]/70">
                            ({item.email})
                          </span>
                        </h2>
                        <p className="mt-1 text-xs text-[var(--solensa-obsidian)]/60">
                          {new Date(item.created_at).toLocaleString()}
                          {item.company ? ` · ${item.company}` : ""}
                          {item.inquiry_type ? ` · ${item.inquiry_type}` : ""}
                          {item.service_slug ? ` · ${item.service_slug}` : ""}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-3">
                        <span
                          className={`rounded-md px-2.5 py-1 text-[11px] font-bold uppercase ${
                            item.email_status === "failed"
                              ? "bg-red-700 text-white"
                              : "bg-[var(--solensa-ice-silver)] text-[var(--solensa-obsidian)]"
                          }`}
                          title={item.email_error || undefined}
                        >
                          Email: {item.email_status}
                        </span>
                        {item.email_status === "failed" && (
                          <button
                            type="button"
                            disabled={busyId === item.id}
                            onClick={() => void handleRetryEmail("inquiry", item.id)}
                            className="rounded-lg border border-red-700 px-3 py-1.5 text-xs font-semibold text-red-800 transition hover:bg-red-700 hover:text-white"
                          >
                            Retry Email
                          </button>
                        )}
                        <select
                          aria-label={`Status for ${item.reference_code}`}
                          disabled={busyId === item.id}
                          value={item.status}
                          onChange={(e) =>
                            void updateInquiryStatus(
                              item.id,
                              e.target.value as InquiryRow["status"],
                            )
                          }
                          className="rounded-lg border border-[var(--solensa-obsidian)]/25 bg-white px-3 py-2 text-xs font-semibold"
                        >
                          <option value="new">New</option>
                          <option value="in_review">In review</option>
                          <option value="responded">Responded</option>
                          <option value="archived">Archived</option>
                        </select>
                      </div>
                    </div>
                    <p className="mt-4 whitespace-pre-line text-sm leading-7 text-[var(--solensa-obsidian)]/82">
                      {item.message}
                    </p>
                    {item.email_error && (
                      <p className="mt-3 text-xs font-medium text-red-800">
                        Email delivery error: {item.email_error}
                      </p>
                    )}
                  </article>
                ))}
                {filteredInquiries.length === 0 && (
                  <p className="rounded-xl bg-[var(--solensa-ice-silver)] p-8 text-center text-sm text-[var(--solensa-obsidian)]/70">
                    No matching inquiries found.
                  </p>
                )}
              </div>
            </div>
          )}

          {tab === "applications" && (
            <div className="mt-8 space-y-4">
              {applications.map((app) => (
                <article
                  key={app.id}
                  className="editorial-card-shadow rounded-xl border border-[var(--solensa-obsidian)]/8 bg-[var(--solensa-ice-silver)] p-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-bold tracking-[0.14em] text-[var(--solensa-gunmetal)]">
                        {app.reference_code} · {app.position}
                      </p>
                      <h2 className="mt-2 font-serif text-2xl">
                        {app.applicant_name}{" "}
                        <span className="text-base font-normal text-[var(--solensa-obsidian)]/70">
                          ({app.applicant_email})
                        </span>
                      </h2>
                      <p className="mt-1 text-xs text-[var(--solensa-obsidian)]/60">
                        {new Date(app.created_at).toLocaleString()} · CV: {app.cv_filename} (
                        {Math.max(1, Math.round(app.cv_size_bytes / 1024))} KB)
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className={`rounded-md px-2.5 py-1 text-[11px] font-bold uppercase ${
                          app.email_status === "failed"
                            ? "bg-red-700 text-white"
                            : "bg-[var(--solensa-ice-silver)] text-[var(--solensa-obsidian)]"
                        }`}
                      >
                        Email: {app.email_status}
                      </span>
                      {app.email_status === "failed" && (
                        <button
                          type="button"
                          disabled={busyId === app.id}
                          onClick={() => void handleRetryEmail("job_application", app.id)}
                          className="rounded-lg border border-red-700 px-3 py-1.5 text-xs font-semibold text-red-800 transition hover:bg-red-700 hover:text-white"
                        >
                          Retry Email
                        </button>
                      )}
                      <button
                        type="button"
                        disabled={busyId === app.id}
                        onClick={() => void handleDownloadCv(app.id)}
                        className="inline-flex items-center gap-2 rounded-lg bg-[var(--solensa-obsidian)] px-3.5 py-2 text-xs font-semibold text-[var(--solensa-white)] transition hover:bg-[var(--solensa-gunmetal)]"
                      >
                        <Download size={14} aria-hidden="true" />
                        Secure CV
                      </button>
                      <select
                        aria-label={`Status for ${app.reference_code}`}
                        disabled={busyId === app.id}
                        value={app.status}
                        onChange={(e) =>
                          void updateApplicationStatus(
                            app.id,
                            e.target.value as ApplicationRow["status"],
                          )
                        }
                        className="rounded-lg border border-[var(--solensa-obsidian)]/25 bg-white px-3 py-2 text-xs font-semibold"
                      >
                        <option value="new">New</option>
                        <option value="shortlisted">Shortlisted</option>
                        <option value="rejected">Rejected</option>
                        <option value="archived">Archived</option>
                      </select>
                    </div>
                  </div>
                  <p className="mt-4 whitespace-pre-line text-sm leading-7 text-[var(--solensa-obsidian)]/82">
                    {app.experience_summary}
                  </p>
                  {app.linkedin_url && (
                    <p className="mt-3 text-xs">
                      <a
                        href={app.linkedin_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[var(--solensa-gunmetal)] underline"
                      >
                        LinkedIn profile
                      </a>
                    </p>
                  )}
                </article>
              ))}
              {applications.length === 0 && (
                <p className="rounded-xl bg-[var(--solensa-ice-silver)] p-8 text-center text-sm text-[var(--solensa-obsidian)]/70">
                  No job applications recorded yet.
                </p>
              )}
            </div>
          )}

          {tab === "subscribers" && (
            <div className="mt-8 overflow-x-auto rounded-xl border border-[var(--solensa-obsidian)]/10 bg-[var(--solensa-ice-silver)] shadow-sm">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[var(--solensa-obsidian)]/15 text-xs uppercase tracking-[0.12em] text-[var(--solensa-gunmetal)]">
                  <tr>
                    <th className="p-4">Email</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Source</th>
                    <th className="p-4">Subscribed</th>
                    <th className="p-4">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--solensa-obsidian)]/10">
                  {subscribers.map((sub) => (
                    <tr key={sub.id}>
                      <td className="p-4 font-medium">{sub.email}</td>
                      <td className="p-4 capitalize">{sub.status}</td>
                      <td className="p-4">{sub.consent_source}</td>
                      <td className="p-4 text-xs text-[var(--solensa-obsidian)]/70">
                        {new Date(sub.subscribed_at).toLocaleDateString()}
                      </td>
                      <td className="p-4">
                        <button
                          type="button"
                          disabled={busyId === sub.id}
                          onClick={() =>
                            void updateSubscriberStatus(
                              sub.id,
                              sub.status === "subscribed" ? "unsubscribed" : "subscribed",
                            )
                          }
                          className="rounded-lg border border-[var(--solensa-obsidian)]/25 px-3 py-1.5 text-xs font-semibold hover:border-[var(--solensa-gunmetal)] hover:text-[var(--solensa-gunmetal)]"
                        >
                          {sub.status === "subscribed" ? "Mark unsubscribed" : "Reactivate"}
                        </button>
                      </td>
                    </tr>
                  ))}
                  {subscribers.length === 0 && (
                    <tr>
                      <td colSpan={5} className="p-8 text-center text-[var(--solensa-obsidian)]/70">
                        No subscribers yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {tab === "audit" && (
            <div className="mt-8 overflow-x-auto rounded-xl border border-[var(--solensa-obsidian)]/10 bg-[var(--solensa-ice-silver)] shadow-sm">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[var(--solensa-obsidian)]/15 text-xs uppercase tracking-[0.12em] text-[var(--solensa-gunmetal)]">
                  <tr>
                    <th className="p-4">Timestamp</th>
                    <th className="p-4">Action</th>
                    <th className="p-4">Entity</th>
                    <th className="p-4">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--solensa-obsidian)]/10">
                  {auditLogs.map((log) => (
                    <tr key={log.id}>
                      <td className="p-4 text-xs text-[var(--solensa-obsidian)]/70">
                        {new Date(log.created_at).toLocaleString()}
                      </td>
                      <td className="p-4 font-semibold">{log.action}</td>
                      <td className="p-4 text-xs">{log.entity_type}</td>
                      <td className="p-4 font-mono text-xs text-[var(--solensa-obsidian)]/75">
                        {JSON.stringify(log.metadata)}
                      </td>
                    </tr>
                  ))}
                  {auditLogs.length === 0 && (
                    <tr>
                      <td colSpan={4} className="p-8 text-center text-[var(--solensa-obsidian)]/70">
                        No audit events recorded yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
