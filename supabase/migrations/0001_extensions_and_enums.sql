-- 0001_extensions_and_enums.sql
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

CREATE TYPE verification_status_enum AS ENUM (
  'draft',
  'pending_verification',
  'verified',
  'published',
  'needs_update',
  'archived'
);

CREATE TYPE kn_review_status_enum AS ENUM (
  'needs_review',
  'reviewed',
  'approved'
);

CREATE TYPE rule_type_enum AS ENUM (
  'mandatory',
  'exclusion',
  'preferred',
  'verification_only'
);

CREATE TYPE rule_operator_enum AS ENUM (
  'eq',
  'neq',
  'in',
  'not_in',
  'gte',
  'lte',
  'between',
  'exists',
  'boolean'
);

CREATE TYPE group_logic_enum AS ENUM (
  'all_of',
  'any_of'
);

CREATE TYPE eligibility_status_enum AS ENUM (
  'potentially_eligible',
  'needs_more_info',
  'not_currently_eligible'
);

CREATE TYPE checklist_status_enum AS ENUM (
  'available',
  'not_available',
  'need_help'
);

CREATE TYPE application_status_enum AS ENUM (
  'not_started',
  'documents_pending',
  'ready_to_apply',
  'applied',
  'under_review',
  'approved',
  'rejected'
);

CREATE TYPE admin_role_enum AS ENUM (
  'super_admin',
  'content_editor',
  'verifier',
  'center_manager',
  'viewer'
);

CREATE TYPE center_type_enum AS ENUM (
  'grama_one',
  'csc',
  'karnataka_one',
  'govt_office',
  'department_center'
);

-- Shared updated_at trigger function
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;
