# Deployment Architecture & Migration Plan

> **Live Hosting Protection:** `solensaenterprise.com` currently serves WordPress on **StackCP/Apache** (`ns1.stackdns.com`–`ns4.stackdns.com`, PHP 8.4, StackCDN). Do **not** overwrite `public_html`, remove WordPress, or alter DNS without explicit production migration approval.

---

## Hosting Target Comparison

| Target | Static Export (`./out`) | Preview & Rollback | Cost | Risk to Live WordPress |
| :--- | :--- | :--- | :--- | :--- |
| **Cloudflare Pages** *(Recommended)* | Native static CDN, zero `basePath` hacks, global edge caching, instant atomic rollbacks | Built-in preview URLs per branch/deployment without touching StackCP | \$0/month (Free tier) | **Zero** until DNS `A`/`CNAME` is intentionally cut over |
| **GitHub Pages** *(Current Preview)* | Supported, but repo subpath requires `/solensa-enterprise-` `basePath` unless a custom domain CNAME is attached | Single branch deployment via `.github/workflows/deploy-pages.yml` | \$0/month | **Zero** |
| **StackCP Static Hosting** | Supported by Apache (`trailingSlash: true` -> `/route/index.html`), no Node.js runtime | Manual upload / overwrite of `public_html`; no atomic rollback or branch previews | Included in hosting plan | **High** if uploaded directly to live `public_html` |

### Recommendation
1. **Preview / Staging**: Deploy `./out` built with `SOLENSA_ROOT_BUILD=true` (via `.github/workflows/preview-build.yml`) to **Cloudflare Pages** (connected to a staging/preview hostname such as `preview.solensaenterprise.com` or `*.pages.dev`), backed by the **development** Supabase project. Keep `.github/workflows/deploy-pages.yml` intact in the meantime.
2. **Production**: Keep **Cloudflare Pages** as the primary static host (or upload `./out` to StackCP only after full WordPress archival backup and explicit migration approval).

---

## Environment Separation (`Development` vs `Production`)

| Setting | Development | Production |
| :--- | :--- | :--- |
| **Supabase Project** | Dedicated dev project | Separate production project |
| **Admin Auth** | Test admin account (`enable_signup = false`) | Real admin account (`davidryan01542@gmail.com`) |
| **Turnstile Keys** | Cloudflare test site/secret keys | Production Cloudflare Turnstile keys for `solensaenterprise.com` |
| **Resend Sender** | `onboarding@resend.dev` (`RESEND_DOMAIN_VERIFIED=false`) | `Solensa Enterprise <notifications@solensaenterprise.com>` (`RESEND_DOMAIN_VERIFIED=true` after SPF/DKIM DNS verification) |
| **ALLOWED_ORIGINS** | `http://localhost:3000,https://<preview-host>` | `https://solensaenterprise.com,https://www.solensaenterprise.com` |
| **ENVIRONMENT Secret** | `development` | `production` |

---

## Resend Domain Verification (SPF & DKIM on StackDNS)
Before enabling `RESEND_DOMAIN_VERIFIED=true`:
1. Add `solensaenterprise.com` in Resend Domains.
2. Add the Resend-provided **DKIM** (`TXT`) and **SPF/Return-Path** (`MX` + `TXT`) records in StackCP DNS (`stackdns.com`) without removing existing email MX records for the root domain (use a subdomain like `send.solensaenterprise.com` for Resend's Return-Path!).
3. Confirm status shows **Verified** in Resend before switching `RESEND_DOMAIN_VERIFIED=true`.

---

## Eventual Production Domain Migration Procedure (Requires Approval)
1. Back up the full StackCP WordPress `public_html` files and MySQL database.
2. Provision production Supabase project, run all 3 migrations (`202612100001`–`202612100003`), verify `enable_signup = false`, and seed `admin_profiles`.
3. Deploy all 7 Edge Functions (`submit-inquiry`, `newsletter-subscribe`, `newsletter-unsubscribe`, `submit-application`, `admin-cv-url`, `admin-retry-email`, `health`) with production secrets.
4. Verify `/health` returns `200 { status: "healthy" }`.
5. Run `.github/workflows/production-release.yml` (requires GitHub `production` environment approval) to produce the root-domain `./out` bundle.
6. Deploy to Cloudflare Pages (or StackCP after archiving WordPress), update DNS, and verify all forms + `/admin` live.
