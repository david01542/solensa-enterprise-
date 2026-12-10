-- Solensa Enterprise — Rollback for 202612100003_production_hardening.sql

BEGIN;

DROP TRIGGER IF EXISTS trg_admin_profiles_audit ON public.admin_profiles;
DROP FUNCTION IF EXISTS public.audit_admin_profile_change();
DROP FUNCTION IF EXISTS public.purge_expired_rate_limits(integer);

COMMIT;
