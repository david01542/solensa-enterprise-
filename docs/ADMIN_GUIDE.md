# Administrator Guide

## 1. Provisioning an Administrator
Public self-registration is disabled (`enable_signup = false`). To grant admin access:
1. Invite or create the user in **Supabase Dashboard -> Authentication -> Users**.
2. Copy their `User UID` and insert a row into `public.admin_profiles`:
   ```sql
   INSERT INTO public.admin_profiles (id, email, full_name, role, is_active)
   VALUES ('<AUTH_USER_UUID>', 'davidryan01542@gmail.com', 'Solensa Administrator', 'super_admin', true);
   ```
3. To revoke access immediately, set `is_active = false` in `public.admin_profiles`.

## 2. Signing In
- Navigate to `/admin/login/`.
- Enter your provisioned email and password.
- On sign-in, the dashboard verifies `admin_profiles.is_active = true` before loading any records.

## 3. Managing Inquiries, Applications, and Subscribers
- **Inquiries**: Search by reference code (`SOL-YYYY-XXXXXX`), name, email, market, or message; filter by status (`new`, `in_review`, `responded`, `archived`) or kind (`general`, `country`). Update statuses directly via the row dropdown.
- **Failed Email Alerts**: Any inquiry or application whose Resend email failed displays a `Failed Email Alerts` count and an `Email: failed` badge with a **Retry Email** button.
- **Job Applications & Secure CV Download**: Click **Secure CV** on an application to request a short-lived (`60-second`) signed download URL from `/admin-cv-url`. Every download is recorded in `audit_logs`.
- **Subscribers**: View consent timestamps and toggle subscription status if a manual opt-out is requested.
- **Audit Log**: Inspect all submission, email-delivery, status-change, and CV-access events.
