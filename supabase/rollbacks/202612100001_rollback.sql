-- Solensa Enterprise — Rollback for 202612100001_initial_schema.sql
-- WARNING: Destructive rollback. Drops all Phase 3 tables, triggers, and RPC functions.

BEGIN;

DROP TRIGGER IF EXISTS trg_applications_audit ON public.job_applications;
DROP TRIGGER IF EXISTS trg_applications_guard ON public.job_applications;
DROP TRIGGER IF EXISTS trg_applications_updated_at ON public.job_applications;

DROP TRIGGER IF EXISTS trg_subscribers_audit ON public.newsletter_subscribers;
DROP TRIGGER IF EXISTS trg_subscribers_guard ON public.newsletter_subscribers;
DROP TRIGGER IF EXISTS trg_subscribers_updated_at ON public.newsletter_subscribers;

DROP TRIGGER IF EXISTS trg_inquiries_audit ON public.inquiries;
DROP TRIGGER IF EXISTS trg_inquiries_guard ON public.inquiries;
DROP TRIGGER IF EXISTS trg_inquiries_updated_at ON public.inquiries;

DROP TRIGGER IF EXISTS trg_admin_profiles_guard ON public.admin_profiles;
DROP TRIGGER IF EXISTS trg_admin_profiles_updated_at ON public.admin_profiles;

DROP FUNCTION IF EXISTS public.submit_application_atomic(text, text, text, text, text, text, text, text, text, integer, text, text, integer);
DROP FUNCTION IF EXISTS public.submit_inquiry_atomic(text, text, text, text, text, text, text, text, text, text, text, text, text, text, integer);
DROP FUNCTION IF EXISTS public.consume_rate_limit(text, integer, integer);
DROP FUNCTION IF EXISTS public.audit_status_change();
DROP FUNCTION IF EXISTS public.guard_subscriber_update();
DROP FUNCTION IF EXISTS public.guard_application_update();
DROP FUNCTION IF EXISTS public.guard_inquiry_update();
DROP FUNCTION IF EXISTS public.guard_admin_profile_update();
DROP FUNCTION IF EXISTS public.is_super_admin();
DROP FUNCTION IF EXISTS public.is_active_admin();
DROP FUNCTION IF EXISTS public.set_updated_at();

DROP TABLE IF EXISTS public.rate_limits;
DROP TABLE IF EXISTS public.audit_logs;
DROP TABLE IF EXISTS public.job_applications;
DROP TABLE IF EXISTS public.newsletter_subscribers;
DROP TABLE IF EXISTS public.inquiries;
DROP TABLE IF EXISTS public.admin_profiles;

COMMIT;
