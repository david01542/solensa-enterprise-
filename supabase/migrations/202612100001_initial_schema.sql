-- Solensa Enterprise — Phase 3 Milestone 1: Initial Schema, Atomic Concurrency Guards & Triggers
-- Forward Migration 202612100001

BEGIN;

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. Administrator Profiles (linked 1:1 to Supabase Auth users; no public signup)
CREATE TABLE IF NOT EXISTS public.admin_profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL UNIQUE CHECK (email = lower(email)),
  full_name text NOT NULL CHECK (char_length(trim(full_name)) BETWEEN 2 AND 120),
  role text NOT NULL DEFAULT 'admin' CHECK (role IN ('super_admin', 'admin', 'reviewer')),
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 2. General & Country-Specific Inquiries
CREATE TABLE IF NOT EXISTS public.inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_code text NOT NULL UNIQUE CHECK (reference_code ~ '^SOL-[0-9]{4}-[A-Z0-9]{6}$'),
  inquiry_kind text NOT NULL CHECK (inquiry_kind IN ('general', 'country')),
  full_name text NOT NULL CHECK (char_length(trim(full_name)) BETWEEN 2 AND 120),
  email text NOT NULL CHECK (email = lower(email) AND char_length(email) <= 254),
  company text CHECK (company IS NULL OR char_length(company) <= 160),
  phone text CHECK (phone IS NULL OR char_length(phone) <= 40),
  inquiry_type text CHECK (inquiry_type IS NULL OR char_length(inquiry_type) <= 80),
  market_slug text CHECK (market_slug IS NULL OR char_length(market_slug) <= 64),
  service_category text CHECK (service_category IS NULL OR char_length(service_category) <= 120),
  service_slug text CHECK (service_slug IS NULL OR char_length(service_slug) <= 120),
  message text NOT NULL CHECK (char_length(trim(message)) BETWEEN 5 AND 5000),
  requirements text CHECK (requirements IS NULL OR char_length(requirements) <= 3000),
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'in_review', 'responded', 'archived')),
  assigned_to uuid REFERENCES public.admin_profiles(id) ON DELETE SET NULL,
  submission_fingerprint text NOT NULL CHECK (char_length(submission_fingerprint) = 64),
  ip_hash text NOT NULL CHECK (char_length(ip_hash) = 64),
  email_status text NOT NULL DEFAULT 'pending' CHECK (email_status IN ('pending', 'sent', 'failed', 'skipped')),
  email_provider_id text,
  email_error text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 3. Newsletter Subscribers (token stored strictly as SHA-256 hex hash)
CREATE TABLE IF NOT EXISTS public.newsletter_subscribers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL UNIQUE CHECK (email = lower(email) AND char_length(email) <= 254),
  status text NOT NULL DEFAULT 'subscribed' CHECK (status IN ('subscribed', 'unsubscribed')),
  consent_given boolean NOT NULL DEFAULT true CHECK (consent_given = true),
  consent_source text NOT NULL DEFAULT 'modal' CHECK (char_length(consent_source) BETWEEN 2 AND 60),
  consent_at timestamptz NOT NULL DEFAULT now(),
  unsubscribe_token_hash text NOT NULL UNIQUE CHECK (char_length(unsubscribe_token_hash) = 64),
  ip_hash text NOT NULL CHECK (char_length(ip_hash) = 64),
  email_status text NOT NULL DEFAULT 'pending' CHECK (email_status IN ('pending', 'sent', 'failed', 'skipped')),
  email_provider_id text,
  email_error text,
  subscribed_at timestamptz NOT NULL DEFAULT now(),
  unsubscribed_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 4. Career Job Applications (CV stored strictly in private bucket)
CREATE TABLE IF NOT EXISTS public.job_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_code text NOT NULL UNIQUE CHECK (reference_code ~ '^APP-[0-9]{4}-[A-Z0-9]{6}$'),
  applicant_name text NOT NULL CHECK (char_length(trim(applicant_name)) BETWEEN 2 AND 120),
  applicant_email text NOT NULL CHECK (applicant_email = lower(applicant_email) AND char_length(applicant_email) <= 254),
  position text NOT NULL CHECK (char_length(trim(position)) BETWEEN 2 AND 160),
  experience_summary text NOT NULL CHECK (char_length(trim(experience_summary)) BETWEEN 10 AND 5000),
  linkedin_url text CHECK (linkedin_url IS NULL OR linkedin_url ~ '^https?://'),
  cv_storage_path text NOT NULL UNIQUE CHECK (cv_storage_path ~ '^applications/[0-9]{4}/[0-9]{2}/[a-f0-9-]{36}\.(pdf|doc|docx)$'),
  cv_filename text NOT NULL CHECK (char_length(trim(cv_filename)) BETWEEN 1 AND 255),
  cv_mime_type text NOT NULL CHECK (
    cv_mime_type IN (
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    )
  ),
  cv_size_bytes integer NOT NULL CHECK (cv_size_bytes BETWEEN 1 AND 5242880),
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'shortlisted', 'rejected', 'archived')),
  reviewed_by uuid REFERENCES public.admin_profiles(id) ON DELETE SET NULL,
  submission_fingerprint text NOT NULL CHECK (char_length(submission_fingerprint) = 64),
  ip_hash text NOT NULL CHECK (char_length(ip_hash) = 64),
  email_status text NOT NULL DEFAULT 'pending' CHECK (email_status IN ('pending', 'sent', 'failed', 'skipped')),
  email_provider_id text,
  email_error text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 5. Append-Only Security & Operational Audit Logs
CREATE TABLE IF NOT EXISTS public.audit_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id uuid REFERENCES public.admin_profiles(id) ON DELETE SET NULL,
  action text NOT NULL CHECK (char_length(trim(action)) BETWEEN 2 AND 100),
  entity_type text NOT NULL CHECK (entity_type IN ('inquiry', 'job_application', 'newsletter_subscriber', 'admin_profile', 'storage_cv')),
  entity_id uuid,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  ip_hash text,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 6. Atomic Persistent Rate Limit Buckets (service_role only; prevents concurrent TOCTOU bypass)
CREATE TABLE IF NOT EXISTS public.rate_limits (
  rate_key text PRIMARY KEY,
  window_start timestamptz NOT NULL DEFAULT now(),
  request_count integer NOT NULL DEFAULT 1 CHECK (request_count >= 1),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_inquiries_status_created ON public.inquiries (status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_inquiries_kind_created ON public.inquiries (inquiry_kind, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_inquiries_fingerprint_created ON public.inquiries (submission_fingerprint, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_inquiries_email_status ON public.inquiries (email_status);

CREATE INDEX IF NOT EXISTS idx_subscribers_status ON public.newsletter_subscribers (status, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_applications_status_created ON public.job_applications (status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_applications_fingerprint_created ON public.job_applications (submission_fingerprint, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_applications_email_status ON public.job_applications (email_status);

CREATE INDEX IF NOT EXISTS idx_audit_logs_entity ON public.audit_logs (entity_type, entity_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_audit_logs_created ON public.audit_logs (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_rate_limits_updated ON public.rate_limits (updated_at);

-- Helper Functions (SECURITY DEFINER hardened with restricted search_path)
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  NEW.updated_at := pg_catalog.now();
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.is_active_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_profiles ap
    WHERE ap.id = auth.uid()
      AND ap.is_active = true
  );
$$;

CREATE OR REPLACE FUNCTION public.is_super_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_profiles ap
    WHERE ap.id = auth.uid()
      AND ap.is_active = true
      AND ap.role = 'super_admin'
  );
$$;

-- Privilege-escalation & payload-immutability guards
CREATE OR REPLACE FUNCTION public.guard_admin_profile_update()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  IF pg_catalog.current_setting('role', true) <> 'service_role' THEN
    IF NEW.role IS DISTINCT FROM OLD.role
       OR NEW.is_active IS DISTINCT FROM OLD.is_active
       OR NEW.email IS DISTINCT FROM OLD.email
       OR NEW.id IS DISTINCT FROM OLD.id THEN
      RAISE EXCEPTION 'Privilege escalation or identity modification is not permitted';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.guard_inquiry_update()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  IF pg_catalog.current_setting('role', true) <> 'service_role' THEN
    IF NEW.reference_code IS DISTINCT FROM OLD.reference_code
       OR NEW.inquiry_kind IS DISTINCT FROM OLD.inquiry_kind
       OR NEW.full_name IS DISTINCT FROM OLD.full_name
       OR NEW.email IS DISTINCT FROM OLD.email
       OR NEW.company IS DISTINCT FROM OLD.company
       OR NEW.phone IS DISTINCT FROM OLD.phone
       OR NEW.inquiry_type IS DISTINCT FROM OLD.inquiry_type
       OR NEW.market_slug IS DISTINCT FROM OLD.market_slug
       OR NEW.service_category IS DISTINCT FROM OLD.service_category
       OR NEW.service_slug IS DISTINCT FROM OLD.service_slug
       OR NEW.message IS DISTINCT FROM OLD.message
       OR NEW.requirements IS DISTINCT FROM OLD.requirements
       OR NEW.submission_fingerprint IS DISTINCT FROM OLD.submission_fingerprint
       OR NEW.ip_hash IS DISTINCT FROM OLD.ip_hash
       OR NEW.email_status IS DISTINCT FROM OLD.email_status
       OR NEW.email_provider_id IS DISTINCT FROM OLD.email_provider_id
       OR NEW.email_error IS DISTINCT FROM OLD.email_error
       OR NEW.created_at IS DISTINCT FROM OLD.created_at THEN
      RAISE EXCEPTION 'Submitted inquiry payload fields are immutable';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.guard_application_update()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  IF pg_catalog.current_setting('role', true) <> 'service_role' THEN
    IF NEW.reference_code IS DISTINCT FROM OLD.reference_code
       OR NEW.applicant_name IS DISTINCT FROM OLD.applicant_name
       OR NEW.applicant_email IS DISTINCT FROM OLD.applicant_email
       OR NEW.position IS DISTINCT FROM OLD.position
       OR NEW.experience_summary IS DISTINCT FROM OLD.experience_summary
       OR NEW.linkedin_url IS DISTINCT FROM OLD.linkedin_url
       OR NEW.cv_storage_path IS DISTINCT FROM OLD.cv_storage_path
       OR NEW.cv_filename IS DISTINCT FROM OLD.cv_filename
       OR NEW.cv_mime_type IS DISTINCT FROM OLD.cv_mime_type
       OR NEW.cv_size_bytes IS DISTINCT FROM OLD.cv_size_bytes
       OR NEW.submission_fingerprint IS DISTINCT FROM OLD.submission_fingerprint
       OR NEW.ip_hash IS DISTINCT FROM OLD.ip_hash
       OR NEW.email_status IS DISTINCT FROM OLD.email_status
       OR NEW.email_provider_id IS DISTINCT FROM OLD.email_provider_id
       OR NEW.email_error IS DISTINCT FROM OLD.email_error
       OR NEW.created_at IS DISTINCT FROM OLD.created_at THEN
      RAISE EXCEPTION 'Submitted application payload and CV metadata are immutable';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.guard_subscriber_update()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
  IF pg_catalog.current_setting('role', true) <> 'service_role' THEN
    IF NEW.email IS DISTINCT FROM OLD.email
       OR NEW.consent_given IS DISTINCT FROM OLD.consent_given
       OR NEW.consent_source IS DISTINCT FROM OLD.consent_source
       OR NEW.consent_at IS DISTINCT FROM OLD.consent_at
       OR NEW.unsubscribe_token_hash IS DISTINCT FROM OLD.unsubscribe_token_hash
       OR NEW.ip_hash IS DISTINCT FROM OLD.ip_hash
       OR NEW.created_at IS DISTINCT FROM OLD.created_at THEN
      RAISE EXCEPTION 'Subscriber consent and token records are immutable';
    END IF;
    IF NEW.status = 'unsubscribed' AND OLD.status <> 'unsubscribed' AND NEW.unsubscribed_at IS NULL THEN
      NEW.unsubscribed_at := pg_catalog.now();
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

-- Automatic audit logging for status transitions
CREATE OR REPLACE FUNCTION public.audit_status_change()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_entity_type text;
BEGIN
  IF OLD.status IS NOT DISTINCT FROM NEW.status THEN
    RETURN NEW;
  END IF;

  IF TG_TABLE_NAME = 'inquiries' THEN
    v_entity_type := 'inquiry';
  ELSIF TG_TABLE_NAME = 'job_applications' THEN
    v_entity_type := 'job_application';
  ELSIF TG_TABLE_NAME = 'newsletter_subscribers' THEN
    v_entity_type := 'newsletter_subscriber';
  ELSE
    RETURN NEW;
  END IF;

  INSERT INTO public.audit_logs (actor_id, action, entity_type, entity_id, metadata)
  VALUES (
    auth.uid(),
    'status_changed',
    v_entity_type,
    NEW.id,
    pg_catalog.jsonb_build_object('from', OLD.status, 'to', NEW.status)
  );
  RETURN NEW;
END;
$$;

-- Atomic single-statement sliding-window rate limiter (service_role only)
CREATE OR REPLACE FUNCTION public.consume_rate_limit(
  p_key text,
  p_window_seconds integer,
  p_max_requests integer
)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_count integer;
BEGIN
  IF p_key IS NULL OR pg_catalog.char_length(p_key) = 0 OR p_window_seconds <= 0 OR p_max_requests <= 0 THEN
    RETURN false;
  END IF;

  INSERT INTO public.rate_limits (rate_key, window_start, request_count, updated_at)
  VALUES (p_key, pg_catalog.now(), 1, pg_catalog.now())
  ON CONFLICT (rate_key) DO UPDATE
  SET
    window_start = CASE
      WHEN public.rate_limits.window_start + pg_catalog.make_interval(secs => p_window_seconds) <= pg_catalog.now()
      THEN pg_catalog.now()
      ELSE public.rate_limits.window_start
    END,
    request_count = CASE
      WHEN public.rate_limits.window_start + pg_catalog.make_interval(secs => p_window_seconds) <= pg_catalog.now()
      THEN 1
      ELSE public.rate_limits.request_count + 1
    END,
    updated_at = pg_catalog.now()
  RETURNING request_count INTO v_count;

  RETURN v_count <= p_max_requests;
END;
$$;

-- Atomic duplicate-safe inquiry submission RPC (service_role only)
CREATE OR REPLACE FUNCTION public.submit_inquiry_atomic(
  p_reference_code text,
  p_inquiry_kind text,
  p_full_name text,
  p_email text,
  p_company text,
  p_phone text,
  p_inquiry_type text,
  p_market_slug text,
  p_service_category text,
  p_service_slug text,
  p_message text,
  p_requirements text,
  p_submission_fingerprint text,
  p_ip_hash text,
  p_dedupe_seconds integer DEFAULT 600
)
RETURNS TABLE(id uuid, reference_code text, is_duplicate boolean)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_existing_id uuid;
  v_existing_ref text;
  v_new_id uuid;
BEGIN
  PERFORM pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtext('inquiry:' || p_submission_fingerprint));

  SELECT i.id, i.reference_code
  INTO v_existing_id, v_existing_ref
  FROM public.inquiries i
  WHERE i.submission_fingerprint = p_submission_fingerprint
    AND i.created_at > pg_catalog.now() - pg_catalog.make_interval(secs => p_dedupe_seconds)
  ORDER BY i.created_at DESC
  LIMIT 1;

  IF v_existing_id IS NOT NULL THEN
    RETURN QUERY SELECT v_existing_id, v_existing_ref, true;
    RETURN;
  END IF;

  INSERT INTO public.inquiries (
    reference_code,
    inquiry_kind,
    full_name,
    email,
    company,
    phone,
    inquiry_type,
    market_slug,
    service_category,
    service_slug,
    message,
    requirements,
    submission_fingerprint,
    ip_hash
  )
  VALUES (
    p_reference_code,
    p_inquiry_kind,
    p_full_name,
    pg_catalog.lower(p_email),
    p_company,
    p_phone,
    p_inquiry_type,
    p_market_slug,
    p_service_category,
    p_service_slug,
    p_message,
    p_requirements,
    p_submission_fingerprint,
    p_ip_hash
  )
  RETURNING public.inquiries.id INTO v_new_id;

  INSERT INTO public.audit_logs (action, entity_type, entity_id, metadata, ip_hash)
  VALUES (
    'inquiry_submitted',
    'inquiry',
    v_new_id,
    pg_catalog.jsonb_build_object('reference_code', p_reference_code, 'kind', p_inquiry_kind),
    p_ip_hash
  );

  RETURN QUERY SELECT v_new_id, p_reference_code, false;
END;
$$;

-- Atomic duplicate-safe job application submission RPC (service_role only)
CREATE OR REPLACE FUNCTION public.submit_application_atomic(
  p_reference_code text,
  p_applicant_name text,
  p_applicant_email text,
  p_position text,
  p_experience_summary text,
  p_linkedin_url text,
  p_cv_storage_path text,
  p_cv_filename text,
  p_cv_mime_type text,
  p_cv_size_bytes integer,
  p_submission_fingerprint text,
  p_ip_hash text,
  p_dedupe_seconds integer DEFAULT 600
)
RETURNS TABLE(id uuid, reference_code text, is_duplicate boolean)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_existing_id uuid;
  v_existing_ref text;
  v_new_id uuid;
BEGIN
  PERFORM pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtext('application:' || p_submission_fingerprint));

  SELECT j.id, j.reference_code
  INTO v_existing_id, v_existing_ref
  FROM public.job_applications j
  WHERE j.submission_fingerprint = p_submission_fingerprint
    AND j.created_at > pg_catalog.now() - pg_catalog.make_interval(secs => p_dedupe_seconds)
  ORDER BY j.created_at DESC
  LIMIT 1;

  IF v_existing_id IS NOT NULL THEN
    RETURN QUERY SELECT v_existing_id, v_existing_ref, true;
    RETURN;
  END IF;

  INSERT INTO public.job_applications (
    reference_code,
    applicant_name,
    applicant_email,
    position,
    experience_summary,
    linkedin_url,
    cv_storage_path,
    cv_filename,
    cv_mime_type,
    cv_size_bytes,
    submission_fingerprint,
    ip_hash
  )
  VALUES (
    p_reference_code,
    p_applicant_name,
    pg_catalog.lower(p_applicant_email),
    p_position,
    p_experience_summary,
    p_linkedin_url,
    p_cv_storage_path,
    p_cv_filename,
    p_cv_mime_type,
    p_cv_size_bytes,
    p_submission_fingerprint,
    p_ip_hash
  )
  RETURNING public.job_applications.id INTO v_new_id;

  INSERT INTO public.audit_logs (action, entity_type, entity_id, metadata, ip_hash)
  VALUES (
    'application_submitted',
    'job_application',
    v_new_id,
    pg_catalog.jsonb_build_object('reference_code', p_reference_code, 'position', p_position),
    p_ip_hash
  );

  RETURN QUERY SELECT v_new_id, p_reference_code, false;
END;
$$;

-- Attach Triggers
DROP TRIGGER IF EXISTS trg_admin_profiles_updated_at ON public.admin_profiles;
CREATE TRIGGER trg_admin_profiles_updated_at
  BEFORE UPDATE ON public.admin_profiles
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_admin_profiles_guard ON public.admin_profiles;
CREATE TRIGGER trg_admin_profiles_guard
  BEFORE UPDATE ON public.admin_profiles
  FOR EACH ROW EXECUTE FUNCTION public.guard_admin_profile_update();

DROP TRIGGER IF EXISTS trg_inquiries_updated_at ON public.inquiries;
CREATE TRIGGER trg_inquiries_updated_at
  BEFORE UPDATE ON public.inquiries
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_inquiries_guard ON public.inquiries;
CREATE TRIGGER trg_inquiries_guard
  BEFORE UPDATE ON public.inquiries
  FOR EACH ROW EXECUTE FUNCTION public.guard_inquiry_update();

DROP TRIGGER IF EXISTS trg_inquiries_audit ON public.inquiries;
CREATE TRIGGER trg_inquiries_audit
  AFTER UPDATE ON public.inquiries
  FOR EACH ROW EXECUTE FUNCTION public.audit_status_change();

DROP TRIGGER IF EXISTS trg_subscribers_updated_at ON public.newsletter_subscribers;
CREATE TRIGGER trg_subscribers_updated_at
  BEFORE UPDATE ON public.newsletter_subscribers
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_subscribers_guard ON public.newsletter_subscribers;
CREATE TRIGGER trg_subscribers_guard
  BEFORE UPDATE ON public.newsletter_subscribers
  FOR EACH ROW EXECUTE FUNCTION public.guard_subscriber_update();

DROP TRIGGER IF EXISTS trg_subscribers_audit ON public.newsletter_subscribers;
CREATE TRIGGER trg_subscribers_audit
  AFTER UPDATE ON public.newsletter_subscribers
  FOR EACH ROW EXECUTE FUNCTION public.audit_status_change();

DROP TRIGGER IF EXISTS trg_applications_updated_at ON public.job_applications;
CREATE TRIGGER trg_applications_updated_at
  BEFORE UPDATE ON public.job_applications
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_applications_guard ON public.job_applications;
CREATE TRIGGER trg_applications_guard
  BEFORE UPDATE ON public.job_applications
  FOR EACH ROW EXECUTE FUNCTION public.guard_application_update();

DROP TRIGGER IF EXISTS trg_applications_audit ON public.job_applications;
CREATE TRIGGER trg_applications_audit
  AFTER UPDATE ON public.job_applications
  FOR EACH ROW EXECUTE FUNCTION public.audit_status_change();

COMMIT;
