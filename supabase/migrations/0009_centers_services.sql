-- 0009_centers_services.sql
CREATE TABLE application_centers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name_en TEXT NOT NULL,
  name_kn TEXT NOT NULL,
  center_type center_type_enum NOT NULL,
  address_en TEXT NOT NULL,
  address_kn TEXT,
  district TEXT NOT NULL DEFAULT 'Belagavi',
  taluk TEXT NOT NULL,
  village TEXT,
  pin_code TEXT,
  latitude DOUBLE PRECISION NOT NULL,
  longitude DOUBLE PRECISION NOT NULL,
  phone TEXT,
  working_hours TEXT,
  source_url TEXT NOT NULL,
  verification_status verification_status_enum NOT NULL DEFAULT 'pending_verification',
  last_verified_at TIMESTAMPTZ,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE center_services (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  center_id UUID NOT NULL REFERENCES application_centers(id) ON DELETE CASCADE,
  scheme_id UUID NOT NULL REFERENCES schemes(id) ON DELETE CASCADE,
  is_verified BOOLEAN NOT NULL DEFAULT FALSE,
  UNIQUE (center_id, scheme_id)
);

CREATE TABLE center_reports (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  center_id UUID REFERENCES application_centers(id) ON DELETE SET NULL,
  reporter_profile_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  report_type TEXT NOT NULL CHECK (report_type IN ('new_center', 'correction', 'closed')),
  payload JSONB NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_application_centers_updated_at
  BEFORE UPDATE ON application_centers
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
