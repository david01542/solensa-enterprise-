-- Solensa Enterprise — Phase 3 Milestone 1: Row Level Security, Function Permissions & Private CV Storage
-- Forward Migration 202612100002

BEGIN;

-- 1. Enable and force RLS on every table
ALTER TABLE public.admin_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_profiles FORCE ROW LEVEL SECURITY;

ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inquiries FORCE ROW LEVEL SECURITY;

ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.newsletter_subscribers FORCE ROW LEVEL SECURITY;

ALTER TABLE public.job_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.job_applications FORCE ROW LEVEL SECURITY;

ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs FORCE ROW LEVEL SECURITY;

ALTER TABLE public.rate_limits ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rate_limits FORCE ROW LEVEL SECURITY;

-- 2. Lock down default table & function privileges
REVOKE ALL ON public.admin_profiles FROM PUBLIC, anon;
REVOKE ALL ON public.inquiries FROM PUBLIC, anon;
REVOKE ALL ON public.newsletter_subscribers FROM PUBLIC, anon;
REVOKE ALL ON public.job_applications FROM PUBLIC, anon;
REVOKE ALL ON public.audit_logs FROM PUBLIC, anon;
REVOKE ALL ON public.rate_limits FROM PUBLIC, anon, authenticated;

-- Authenticated admins may read/update via RLS (never delete, never insert directly except via service_role)
REVOKE INSERT, DELETE ON public.admin_profiles FROM authenticated;
REVOKE INSERT, DELETE ON public.inquiries FROM authenticated;
REVOKE INSERT, DELETE ON public.newsletter_subscribers FROM authenticated;
REVOKE INSERT, DELETE ON public.job_applications FROM authenticated;
REVOKE INSERT, UPDATE, DELETE ON public.audit_logs FROM authenticated;

GRANT SELECT, UPDATE ON public.admin_profiles TO authenticated;
GRANT SELECT, UPDATE ON public.inquiries TO authenticated;
GRANT SELECT, UPDATE ON public.newsletter_subscribers TO authenticated;
GRANT SELECT, UPDATE ON public.job_applications TO authenticated;
GRANT SELECT ON public.audit_logs TO authenticated;

-- Function execution permissions
REVOKE ALL ON FUNCTION public.is_active_admin() FROM PUBLIC;
REVOKE ALL ON FUNCTION public.is_super_admin() FROM PUBLIC;
REVOKE ALL ON FUNCTION public.consume_rate_limit(text, integer, integer) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.submit_inquiry_atomic(text, text, text, text, text, text, text, text, text, text, text, text, text, text, integer) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.submit_application_atomic(text, text, text, text, text, text, text, text, text, integer, text, text, integer) FROM PUBLIC, anon, authenticated;

GRANT EXECUTE ON FUNCTION public.is_active_admin() TO authenticated;
GRANT EXECUTE ON FUNCTION public.is_super_admin() TO authenticated;
GRANT EXECUTE ON FUNCTION public.consume_rate_limit(text, integer, integer) TO service_role;
GRANT EXECUTE ON FUNCTION public.submit_inquiry_atomic(text, text, text, text, text, text, text, text, text, text, text, text, text, text, integer) TO service_role;
GRANT EXECUTE ON FUNCTION public.submit_application_atomic(text, text, text, text, text, text, text, text, text, integer, text, text, integer) TO service_role;

-- 3. RLS Policies
-- admin_profiles: active admin can inspect own profile; super_admin can inspect all profiles; self-update allowed only for full_name (guarded by trigger)
DROP POLICY IF EXISTS "admin_profiles_select_self_or_super" ON public.admin_profiles;
CREATE POLICY "admin_profiles_select_self_or_super"
  ON public.admin_profiles
  FOR SELECT
  TO authenticated
  USING (id = auth.uid() OR public.is_super_admin());

DROP POLICY IF EXISTS "admin_profiles_update_self" ON public.admin_profiles;
CREATE POLICY "admin_profiles_update_self"
  ON public.admin_profiles
  FOR UPDATE
  TO authenticated
  USING (id = auth.uid() AND is_active = true)
  WITH CHECK (id = auth.uid() AND is_active = true);

-- inquiries: strictly active admins only
DROP POLICY IF EXISTS "inquiries_admin_select" ON public.inquiries;
CREATE POLICY "inquiries_admin_select"
  ON public.inquiries
  FOR SELECT
  TO authenticated
  USING (public.is_active_admin());

DROP POLICY IF EXISTS "inquiries_admin_update" ON public.inquiries;
CREATE POLICY "inquiries_admin_update"
  ON public.inquiries
  FOR UPDATE
  TO authenticated
  USING (public.is_active_admin())
  WITH CHECK (public.is_active_admin());

-- job_applications: strictly active admins only
DROP POLICY IF EXISTS "job_applications_admin_select" ON public.job_applications;
CREATE POLICY "job_applications_admin_select"
  ON public.job_applications
  FOR SELECT
  TO authenticated
  USING (public.is_active_admin());

DROP POLICY IF EXISTS "job_applications_admin_update" ON public.job_applications;
CREATE POLICY "job_applications_admin_update"
  ON public.job_applications
  FOR UPDATE
  TO authenticated
  USING (public.is_active_admin())
  WITH CHECK (public.is_active_admin());

-- newsletter_subscribers: strictly active admins only
DROP POLICY IF EXISTS "subscribers_admin_select" ON public.newsletter_subscribers;
CREATE POLICY "subscribers_admin_select"
  ON public.newsletter_subscribers
  FOR SELECT
  TO authenticated
  USING (public.is_active_admin());

DROP POLICY IF EXISTS "subscribers_admin_update" ON public.newsletter_subscribers;
CREATE POLICY "subscribers_admin_update"
  ON public.newsletter_subscribers
  FOR UPDATE
  TO authenticated
  USING (public.is_active_admin())
  WITH CHECK (public.is_active_admin());

-- audit_logs: append-only read for active admins
DROP POLICY IF EXISTS "audit_logs_admin_select" ON public.audit_logs;
CREATE POLICY "audit_logs_admin_select"
  ON public.audit_logs
  FOR SELECT
  TO authenticated
  USING (public.is_active_admin());

-- 4. Private Storage Bucket for Careers CVs (zero public access; Edge Function service_role only)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'career-cvs',
  'career-cvs',
  false,
  5242880,
  ARRAY[
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ]
)
ON CONFLICT (id) DO UPDATE
SET
  public = false,
  file_size_limit = 5242880,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

COMMIT;
