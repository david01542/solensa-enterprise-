# Solensa Enterprise — Phase 3 Preview & Backend Deployment Guide

> **Hosting Protection:** Do **not** overwrite StackCP `public_html`, remove WordPress, or modify `solensaenterprise.com` DNS without explicit production migration approval.

## 1. Isolated Development / Staging Setup

1. Create a dedicated **development** Supabase project (separate from production credentials).
2. Apply migrations in order:
   - `supabase/migrations/202612100001_initial_schema.sql`
   - `supabase/migrations/202612100002_rls_and_storage.sql`
3. Ensure Supabase Auth has **Sign-ups disabled** (`enable_signup = false`), then create the administrator user and insert their UUID into `public.admin_profiles`.
4. Set Edge Function secrets (never in `.env.local` or frontend code):
   ```bash
   supabase secrets set \
     SUPABASE_URL=https://YOUR_DEV_REF.supabase.co \
     SUPABASE_ANON_KEY=YOUR_DEV_ANON_KEY \
     SUPABASE_SERVICE_ROLE_KEY=YOUR_DEV_SERVICE_ROLE_KEY \
     RESEND_API_KEY=re_YOUR_DEV_KEY \
     RESEND_DOMAIN_VERIFIED=false \
     ADMIN_NOTIFICATION_EMAIL=davidryan01542@gmail.com \
     TURNSTILE_SECRET_KEY=YOUR_DEV_TURNSTILE_SECRET \
     TURNSTILE_ENABLED=true \
     IP_HASH_SALT=$(openssl rand -hex 32) \
     ALLOWED_ORIGINS=http://localhost:3000,https://YOUR_PREVIEW_ORIGIN
   ```
5. Deploy Edge Functions:
   ```bash
   supabase functions deploy submit-inquiry
   supabase functions deploy newsletter-subscribe
   supabase functions deploy newsletter-unsubscribe
   supabase functions deploy submit-application
   supabase functions deploy admin-cv-url
   ```

## 2. Preview Deployment Strategy (Without Touching StackCP WordPress)

- **GitHub Pages** (`.github/workflows/deploy-pages.yml`) remains untouched for `main`.
- **Root-Domain Preview Bundle** (`.github/workflows/preview-build.yml`): builds `./out` with `SOLENSA_ROOT_BUILD=true` (`basePath: ""`), suitable for deploying to a preview host (such as Cloudflare Pages, Netlify, or a staging subdomain like `preview.solensaenterprise.com`) without touching `public_html` or live WordPress.

## 3. Production Migration Checklist (Separate Approval Required)

1. Provision a separate **production** Supabase project and apply both migrations.
2. Verify `solensaenterprise.com` SPF and DKIM DNS records in Resend, then set `RESEND_DOMAIN_VERIFIED=true` and `RESEND_FROM_EMAIL="Solensa Enterprise <notifications@solensaenterprise.com>"`.
3. Configure production Cloudflare Turnstile keys and `ALLOWED_ORIGINS=https://solensaenterprise.com,https://www.solensaenterprise.com`.
4. Build `./out` with `SOLENSA_ROOT_BUILD=true` and production `NEXT_PUBLIC_*` environment variables.
