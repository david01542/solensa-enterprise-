# Database Schema, RLS & Recovery

## Tables

| Table | Purpose | Public Access (`anon`) | Admin Access (`authenticated` + `is_active_admin()`) |
| :--- | :--- | :--- | :--- |
| `public.inquiries` | General & country-specific inquiries | None | `SELECT`, `UPDATE` (`status`, `assigned_to` only) |
| `public.newsletter_subscribers` | Newsletter consent & status | None | `SELECT`, `UPDATE` (`status` only) |
| `public.job_applications` | Careers applications & CV metadata | None | `SELECT`, `UPDATE` (`status`, `reviewed_by` only) |
| `public.admin_profiles` | Active admin directory & roles | None | `SELECT` own row (or all if `super_admin`), `UPDATE` `full_name` only |
| `public.audit_logs` | Append-only operational & security trail | None | `SELECT` only |
| `public.rate_limits` | Sliding-window rate limit buckets | None | None (`service_role` only) |

## Entity Relationship Diagram

```mermaid
erDiagram
    admin_profiles ||--o{ inquiries : "assigned_to"
    admin_profiles ||--o{ job_applications : "reviewed_by"
    admin_profiles ||--o{ audit_logs : "actor_id"

    inquiries {
        uuid id PK
        text reference_code UK
        text inquiry_kind
        text full_name
        text email
        text status
        text submission_fingerprint
        text ip_hash
        text email_status
        timestamptz created_at
    }

    newsletter_subscribers {
        uuid id PK
        text email UK
        text status
        boolean consent_given
        text unsubscribe_token_hash UK
        text ip_hash
        timestamptz subscribed_at
        timestamptz unsubscribed_at
    }

    job_applications {
        uuid id PK
        text reference_code UK
        text applicant_name
        text applicant_email
        text position
        text cv_storage_path UK
        text cv_mime_type
        integer cv_size_bytes
        text status
        text email_status
        timestamptz created_at
    }

    admin_profiles {
        uuid id PK_FK
        text email UK
        text full_name
        text role
        boolean is_active
    }

    audit_logs {
        uuid id PK
        uuid actor_id FK
        text action
        text entity_type
        uuid entity_id
        jsonb metadata
        timestamptz created_at
    }
```

## Migrations & Rollbacks

Forward migrations (`supabase/migrations/`):
1. `202612100001_initial_schema.sql`
2. `202612100002_rls_and_storage.sql`
3. `202612100003_production_hardening.sql`

Reverse rollbacks (`supabase/rollbacks/`):
1. `202612100003_rollback.sql`
2. Empty `career-cvs` Storage bucket, then `202612100002_rollback.sql`
3. `202612100001_rollback.sql` (destructive)

Every `SECURITY DEFINER` function explicitly sets `SET search_path = ''`, qualifies all object names, and revokes execution from `PUBLIC` / `anon`.

## Backup & Recovery Strategy

1. **Automated Backups**: Enable Supabase Daily Backups (and Point-in-Time Recovery on Supabase Pro for production).
2. **Pre-Migration Snapshot**: Always trigger a manual `pg_dump` schema+data backup before running migrations in production:
   ```bash
   pg_dump "$PROD_DB_URL" --format=custom --no-owner --no-privileges -f solensa-pre-migration.dump
   ```
3. **Storage Sync**: Periodically archive objects in `career-cvs` via encrypted backup if compliance retention requires off-platform copies.
4. **Recovery Procedure**:
   - **Bad migration**: Stop Edge Function traffic if needed, restore from pre-migration `pg_dump` (`pg_restore`) or apply the specific rollback script in `supabase/rollbacks/`.
   - **Accidental status/data corruption**: Inspect `public.audit_logs` to identify exact `entity_id` and prior `status`, or restore via PITR to the timestamp immediately prior to the incident.
