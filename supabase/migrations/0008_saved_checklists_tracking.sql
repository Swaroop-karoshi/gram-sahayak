-- 0008_saved_checklists_tracking.sql
CREATE TABLE saved_schemes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  profile_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  scheme_id UUID NOT NULL REFERENCES schemes(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (profile_id, scheme_id)
);

CREATE TABLE user_document_checklists (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  profile_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  document_id UUID NOT NULL REFERENCES documents_master(id) ON DELETE CASCADE,
  status checklist_status_enum NOT NULL DEFAULT 'not_available',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (profile_id, document_id)
);

CREATE TABLE application_tracking (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  profile_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  scheme_id UUID NOT NULL REFERENCES schemes(id) ON DELETE CASCADE,
  status application_status_enum NOT NULL DEFAULT 'not_started',
  acknowledgement_number TEXT,
  applied_date DATE,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (profile_id, scheme_id)
);

CREATE TRIGGER trg_user_document_checklists_updated_at
  BEFORE UPDATE ON user_document_checklists
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TRIGGER trg_application_tracking_updated_at
  BEFORE UPDATE ON application_tracking
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
