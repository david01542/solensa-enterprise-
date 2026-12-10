# Operations, Monitoring & Recovery Runbook

## Monitoring Signals

| Area | Signal / Endpoint | Healthy State | Action on Failure |
| :--- | :--- | :--- | :--- |
| **Application & DB Health** | `GET /functions/v1/health` | HTTP `200`, `checks.env=true`, `database=true`, `privateStorage=true` | Inspect Edge Function logs & Supabase project status |
| **Edge Function Errors** | Supabase Dashboard -> Edge Functions Logs | Zero `5xx` spikes | Check recent secret changes or RPC errors |
| **Email Delivery Failures** | `/admin` KPI card (`Failed Email Alerts`) & `email_status = 'failed'` | `0` failed alerts | Inspect `email_error` column and click **Retry Email** |
| **Database Capacity** | Supabase Dashboard -> Database Health | Disk & connections well below plan quota | Run `SELECT public.purge_expired_rate_limits(86400);` |
| **CV Storage Usage** | Supabase Storage -> `career-cvs` bucket | Within quota; `public = false` | Archive old rejected/archived application CVs |
| **Auth / Security** | `public.audit_logs` & Supabase Auth Logs | Expected admin logins & `cv_signed_url_issued` events | Deactivate compromised admin (`is_active = false`) via SQL |

---

## Incident Troubleshooting Runbooks

### 1. Inquiry Not Received by Email
1. Sign in to `/admin` -> **Inquiries** tab and verify whether the inquiry was saved in PostgreSQL.
2. Check the `Email:` badge on the inquiry card (`sent`, `failed`, or `skipped`) and hover/read `Email delivery error`.
3. Verify Resend Dashboard -> Logs & `RESEND_DOMAIN_VERIFIED` / `RESEND_API_KEY` secrets.
4. Once resolved, click **Retry Email** right inside `/admin` (which calls `/admin-retry-email` and logs to `audit_logs`).

### 2. Failed Newsletter Subscription
1. Check browser network tab or Edge Function logs for `newsletter-subscribe`.
2. Common causes: missing consent checkbox (`400`), failed Turnstile check (`400`), rate limit (`429`, 5 requests / 15 min), or `ALLOWED_ORIGINS` mismatch (`403`).
3. Confirm `newsletter_subscribers` table state in `/admin` -> **Subscribers**.

### 3. Rejected CV Upload
1. Confirm file size is `<= 5 MB` and extension is `.pdf`, `.doc`, or `.docx`.
2. Check `submit-application` logs: renamed text/HTML files or corrupted files fail binary magic-byte header validation (`%PDF-`, OLE2, ZIP).
3. Check rate limit (`3` applications / `30 min` per IP hash -> `429`).

### 4. Admin Login Failure
1. Verify the user exists in Supabase Auth AND has a matching row in `public.admin_profiles` with `is_active = true`.
2. Remember public signups are disabled (`enable_signup = false`).
3. Check browser console for `ALLOWED_ORIGINS` or missing `NEXT_PUBLIC_SUPABASE_*` build variables.

### 5. Backend Outage / Database Connectivity Issue
1. Query `GET /functions/v1/health`.
2. If `database: false`, check Supabase Status / project pause state (Free tier pauses after 7 days of inactivity — upgrade to Pro for production).
3. Verify forms honestly display an error alert (`role="alert"`) and never falsely claim success during an outage.

---

## Backup & Recovery Runbook

1. **Take Manual Backup**:
   ```bash
   pg_dump "$SUPABASE_DB_URL" --format=custom --no-owner --no-privileges -f "backup-$(date +%Y%m%d).dump"
   ```
2. **Restore Database Backup**:
   ```bash
   pg_restore --clean --if-exists --no-owner --no-privileges -d "$SUPABASE_DB_URL" backup-YYYYMMDD.dump
   ```
3. **Rollback Schema Changes**: Execute scripts in `supabase/rollbacks/` in reverse order (`0003` -> empty bucket + `0002` -> `0001`).
4. **Verify Post-Recovery**: Confirm `GET /functions/v1/health` returns `200`, check `SELECT count(*) FROM public.inquiries`, and verify `/admin` login succeeds.
