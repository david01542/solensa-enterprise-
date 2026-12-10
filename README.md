# Solensa Enterprise

Official web platform for **Solensa Enterprise**, built with **Next.js 16** (React 19, TypeScript, Tailwind CSS 4) as a static export (`output: "export"`) paired with **Supabase** (PostgreSQL, Row Level Security, Edge Functions, Authentication, Private Storage), **Resend** transactional email, and **Cloudflare Turnstile**.

> **Live Hosting Note:** `solensaenterprise.com` currently serves WordPress on StackCP/Apache (`stackdns.com`). Do not overwrite `public_html`, remove WordPress, or modify DNS without explicit production migration approval.

---

## Local Development

1. Install dependencies:
   ```bash
   npm ci
   ```
2. Copy `.env.example` to `.env.local` and configure development `NEXT_PUBLIC_*` values (never put `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`, or `TURNSTILE_SECRET_KEY` in `.env.local` or `NEXT_PUBLIC_*`).
3. Start the Next.js development server:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

| Command | Purpose |
| :--- | :--- |
| `npm run dev` | Start Next.js local development server |
| `npm run build` | Build static export into `./out` (`SOLENSA_ROOT_BUILD=true` builds with `basePath=""`) |
| `npm run lint` | Run ESLint across the Next.js codebase |
| `npx tsc --noEmit` | Run strict TypeScript typechecking |
| `npm test` | Run automated unit & security tests (`tests/backend-security.test.mjs`) |
| `node tests/e2e-acceptance.mjs` | Run headless Chrome E2E acceptance suite against `./out` + local mock backend |

---

## Documentation Index

- [Architecture & Security Boundary](docs/ARCHITECTURE.md)
- [Database Schema, RLS & Backup/Recovery](docs/DATABASE.md)
- [Edge Function API Reference](docs/API.md)
- [Deployment Strategy & Hosting Migration](docs/DEPLOYMENT.md)
- [Operations, Monitoring & Troubleshooting Runbook](docs/OPERATIONS_AND_MONITORING.md)
- [Administrator Guide](docs/ADMIN_GUIDE.md)
- [Supabase Migrations & Rollbacks](supabase/README.md)
