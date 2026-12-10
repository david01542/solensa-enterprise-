-- Solensa Enterprise — Phase 4 Milestones 9-10: Production Database Hardening
-- Forward Migration 202612100003

BEGIN;

-- 1. Tighten subscriber update immutability so authenticated admins cannot alter email delivery logs or timestamps
CREATE OR REPLACE FUNCTION public.guard_subscriber_update()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  IF pg_catalog.coalesce(pg_catalog.current_setting('role', true), '') <> 'service_role' THEN
    IF NEW.email IS DISTINCT FROM OLD.email
       OR NEW.consent_given IS DISTINCT FROM OLD.consent_given
       OR NEW.consent_source IS DISTINCT FROM OLD.consent_source
       OR NEW.consent_at IS DISTINCT FROM OLD.consent_at
       OR NEW.unsubscribe_token_hash IS DISTINCT FROM OLD.unsubscribe_token_hash
       OR NEW.ip_hash IS DISTINCT FROM OLD.ip_hash
       OR NEW.email_status IS DISTINCT FROM OLD.email_status
       OR NEW.email_provider_id IS DISTINCT FROM OLD.email_provider_id
       OR NEW.email_error IS DISTINCT FROM OLD.email_error
       OR NEW.subscribed_at IS DISTINCT FROM OLD.subscribed_at
       OR NEW.created_at IS DISTINCT FROM OLD.created_at THEN
      RAISE EXCEPTION 'Subscriber consent, token, and delivery records are immutable';
    END IF;
    IF NEW.status = 'unsubscribed' AND OLD.status <> 'unsubscribed' AND NEW.unsubscribed_at IS NULL THEN
      NEW.unsubscribed_at := pg_catalog.now();
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

-- 2. Audit trigger on admin_profiles changes (role or active state mutations)
CREATE OR REPLACE FUNCTION public.audit_admin_profile_change()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  IF NEW.role IS DISTINCT FROM OLD.role OR NEW.is_active IS DISTINCT FROM OLD.is_active THEN
    INSERT INTO public.audit_logs (actor_id, action, entity_type, entity_id, metadata)
    VALUES (
      auth.uid(),
      'admin_profile_changed',
      'admin_profile',
      NEW.id,
      pg_catalog.jsonb_build_object(
        'role_from', OLD.role,
        'role_to', NEW.role,
        'active_from', OLD.is_active,
        'active_to', NEW.is_active
      )
    );
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_admin_profiles_audit ON public.admin_profiles;
CREATE TRIGGER trg_admin_profiles_audit
  AFTER UPDATE ON public.admin_profiles
  FOR EACH ROW EXECUTE FUNCTION public.audit_admin_profile_change();

-- 3. Bounded maintenance function to purge expired rate limit buckets (service_role only)
CREATE OR REPLACE FUNCTION public.purge_expired_rate_limits(
  p_older_than_seconds integer DEFAULT 86400
)
RETURNS integer
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_deleted integer;
BEGIN
  IF p_older_than_seconds < 60 THEN
    RAISE EXCEPTION 'Retention window must be at least 60 seconds';
  END IF;

  DELETE FROM public.rate_limits
  WHERE updated_at < pg_catalog.now() - pg_catalog.make_interval(secs => p_older_than_seconds);

  GET DIAGNOSTICS v_deleted = ROW_COUNT;
  RETURN v_deleted;
END;
$$;

REVOKE ALL ON FUNCTION public.purge_expired_rate_limits(integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.purge_expired_rate_limits(integer) TO service_role;

COMMIT;
