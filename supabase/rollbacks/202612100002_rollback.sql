-- Solensa Enterprise — Rollback for 202612100002_rls_and_storage.sql

BEGIN;

DROP POLICY IF EXISTS "audit_logs_admin_select" ON public.audit_logs;
DROP POLICY IF EXISTS "subscribers_admin_update" ON public.newsletter_subscribers;
DROP POLICY IF EXISTS "subscribers_admin_select" ON public.newsletter_subscribers;
DROP POLICY IF EXISTS "job_applications_admin_update" ON public.job_applications;
DROP POLICY IF EXISTS "job_applications_admin_select" ON public.job_applications;
DROP POLICY IF EXISTS "inquiries_admin_update" ON public.inquiries;
DROP POLICY IF EXISTS "inquiries_admin_select" ON public.inquiries;
DROP POLICY IF EXISTS "admin_profiles_update_self" ON public.admin_profiles;
DROP POLICY IF EXISTS "admin_profiles_select_self_or_super" ON public.admin_profiles;

-- Note: storage.objects inside career-cvs must be emptied before deleting the bucket in Supabase.
DELETE FROM storage.buckets WHERE id = 'career-cvs';

COMMIT;
