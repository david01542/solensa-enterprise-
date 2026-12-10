# Solensa Enterprise — Supabase Backend & Migrations

## Migration Order
Apply forward migrations in chronological order (`supabase db push` or via SQL Editor):
1. `supabase/migrations/202612100001_initial_schema.sql` — Tables, indexes, constraints, `SECURITY DEFINER` RPCs (`consume_rate_limit`, `submit_inquiry_atomic`, `submit_application_atomic`), immutability triggers, and audit triggers.
2. `supabase/migrations/202612100002_rls_and_storage.sql` — Forced Row Level Security, role grants/revocations, and private `career-cvs` storage bucket.

## Rollback Strategy
Rollbacks are provided in reverse dependency order under `supabase/rollbacks/`:
1. Empty all objects inside the `career-cvs` bucket via Storage API/Dashboard.
2. Run `supabase/rollbacks/202612100002_rollback.sql`.
3. Run `supabase/rollbacks/202612100001_rollback.sql` (destructive: drops tables).

## Initial Admin Provisioning
Public signup must remain disabled in Supabase Auth (`enable_signup = false`).
1. Invite or create the administrator user in Supabase Auth Dashboard.
2. Insert their `auth.users.id` into `public.admin_profiles`:
   ```sql
   INSERT INTO public.admin_profiles (id, email, full_name, role, is_active)
   VALUES ('<AUTH_USER_UUID>', 'davidryan01542@gmail.com', 'Solensa Administrator', 'super_admin', true);
   ```
