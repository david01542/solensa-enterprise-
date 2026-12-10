# Edge Function API Reference

Base URL: `https://<PROJECT_REF>.supabase.co/functions/v1`

All endpoints enforce `ALLOWED_ORIGINS` CORS checks, `X-Content-Type-Options: nosniff`, `Referrer-Policy: no-referrer`, and `Cache-Control: no-store`.

---

## 1. `POST /submit-inquiry`
Handles both General (`/contact`) and Country (`/locations/[country]`) inquiries.
- **Auth**: Public (`anon` key) + Turnstile + honeypot (`website`).
- **Rate Limit**: `5` requests / `15 minutes` per IP hash (`429` when exceeded).
- **Duplicate Protection**: `10-minute` atomic fingerprint lock (`409` with existing `referenceCode`).
- **Request JSON**:
  - `inquiryKind`: `"general" | "country"`
  - `name`, `email`, `message` (required)
  - General: `type` (required), `company`, `phone` (optional)
  - Country: `country`, `category`, `service` (required), `requirements` (optional)
  - `turnstileToken`, `website`
- **Responses**: `201 { ok: true, referenceCode, status: "new", emailStatus, visitorConfirmationSent }`, `400`, `403`, `409`, `429`, `500`.

## 2. `POST /newsletter-subscribe`
- **Auth**: Public + Turnstile + honeypot.
- **Rate Limit**: `5` requests / `15 minutes` per IP hash.
- **Request JSON**: `{ email, consentGiven: true, consentSource?: string, turnstileToken?, website? }`
- **Behavior**: Idempotent if already subscribed (`200 { ok: true, alreadySubscribed: true }`); generates fresh 256-bit unsubscribe token (SHA-256 hashed in DB) for new or reactivated subscribers (`201` / `200`).

## 3. `POST /newsletter-unsubscribe`
- **Auth**: Public token link (`/unsubscribe/?token=...`).
- **Rate Limit**: `10` requests / `15 minutes` per IP hash.
- **Request JSON**: `{ token }`
- **Behavior**: Hashes token with SHA-256, sets `status = 'unsubscribed'`, sends optional confirmation if `RESEND_DOMAIN_VERIFIED=true`, writes `audit_logs`. Returns `200` or `404` for invalid tokens.

## 4. `POST /submit-application`
- **Auth**: Public (`multipart/form-data`) + Turnstile + honeypot.
- **Rate Limit**: `3` requests / `30 minutes` per IP hash.
- **File Rules**: `cv` (`<= 5 MB`), `.pdf`/`.doc`/`.docx`, MIME + binary magic-byte header verification.
- **Atomicity**: Uploads to `career-cvs`, inserts via `submit_application_atomic`, and deletes the uploaded object immediately if DB insert fails or is a duplicate (`409`).

## 5. `GET /admin-cv-url?applicationId=<uuid>`
- **Auth**: `Authorization: Bearer <admin-jwt>` + active `admin_profiles.is_active = true`.
- **Behavior**: Logs `cv_signed_url_issued` in `audit_logs` and returns `{ ok: true, signedUrl, filename, expiresIn: 60 }`.

## 6. `POST /admin-retry-email`
- **Auth**: `Authorization: Bearer <admin-jwt>` + active `admin_profiles.is_active = true`.
- **Request JSON**: `{ entityType: "inquiry" | "job_application", id: "<uuid>" }`
- **Behavior**: Re-attempts Resend delivery to `ADMIN_NOTIFICATION_EMAIL`, updates `email_status` / `email_error`, and logs `inquiry_email_retried` or `application_email_retried`.

## 7. `GET /health`
- **Auth**: Public read-only status probe (exposes zero secrets).
- **Responses**: `200 { ok: true, status: "healthy", checks: { env, database, privateStorage, emailConfigured, turnstileConfigured }, timestamp }` or `503` if degraded.
