# Architecture & Security Design

## System Overview

Solensa Enterprise preserves a static Next.js 16 export (`output: "export"`, `trailingSlash: true`) so it can run on static CDN/shared hosting without a Node.js server. All privileged operations run in **Supabase Edge Functions** backed by **PostgreSQL with forced Row Level Security (RLS)**, **Supabase Auth**, **private Supabase Storage**, **Resend**, and **Cloudflare Turnstile**.

```mermaid
flowchart LR
    Visitor["Public Visitor Browser (Next.js Static Export ./out)"] -->|"HTTPS + Turnstile Token"| Edge["Supabase Edge Functions (Deno)"]
    Admin["Admin Browser (/admin Static Client)"] -->|"Email + Password"| Auth["Supabase Auth (Sign-ups Disabled)"]
    Admin -->|"JWT Bearer Token"| Edge
    Admin -->|"JWT + Forced RLS"| DB["Supabase PostgreSQL"]
    Edge -->|"Service Role RPCs & Writes"| DB
    Edge -->|"Private Upload / 60s Signed URL"| Storage["Supabase Storage (career-cvs Private Bucket)"]
    Edge -->|"Server-Side Secret API"| Resend["Resend Transactional Email"]
    Resend -->|"Admin Alerts"| AdminEmail["davidryan01542@gmail.com"]
    Resend -->|"Confirmations (Domain Verified Only)"| VisitorEmail["Visitor / Applicant"]
```

## Security Controls

1. **Zero Server Secrets in Frontend**: Only `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, and `NEXT_PUBLIC_SITE_URL` appear in client builds. `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`, `TURNSTILE_SECRET_KEY`, and `IP_HASH_SALT` live strictly in Supabase Edge Function secrets.
2. **Forced Row Level Security**: Every table enables `FORCE ROW LEVEL SECURITY`. The `anon` role has zero `SELECT`, `INSERT`, `UPDATE`, or `DELETE` privileges on any table.
3. **Admin Authorization**: Public Auth signups are disabled (`enable_signup = false`). Authenticated users can access `/admin` data only when they have an active row in `public.admin_profiles` (`is_active = true`), enforced in Postgres via `public.is_active_admin()`.
4. **Privilege-Escalation & Immutability Triggers**: Database `BEFORE UPDATE` triggers prevent authenticated admins from modifying `admin_profiles.role`, `admin_profiles.is_active`, or immutable inquiry/application/subscriber payload & delivery fields.
5. **Abuse & Concurrency Protections**:
   - Honeypot hidden field (`website`)
   - Server-side Cloudflare Turnstile verification (`challenges.cloudflare.com/turnstile/v0/siteverify`)
   - Atomic single-statement PostgreSQL rate limiting (`public.consume_rate_limit`)
   - Atomic advisory-locked duplicate detection (`pg_advisory_xact_lock`)
6. **Private CV Storage**: `career-cvs` bucket is `public = false`, restricted to `5 MB` and PDF/DOC/DOCX magic-byte verification, stored under UUID paths, and served strictly through `GET /admin-cv-url` 60-second signed URLs with audit logging.
7. **Unsubscribe Token Security**: 32-byte CSPRNG tokens are generated per subscriber; only their SHA-256 hex digest (`unsubscribe_token_hash`) is stored in PostgreSQL.
