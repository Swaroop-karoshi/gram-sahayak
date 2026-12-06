-- 0002_locations.sql
CREATE TABLE locations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  state_code TEXT NOT NULL DEFAULT 'KA',
  state_name_en TEXT NOT NULL,
  state_name_kn TEXT NOT NULL,
  district_code TEXT NOT NULL,
  district_name_en TEXT NOT NULL,
  district_name_kn TEXT NOT NULL,
  taluk_name_en TEXT,
  taluk_name_kn TEXT,
  village_name_en TEXT,
  village_name_kn TEXT,
  pin_code TEXT,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_locations_updated_at
  BEFORE UPDATE ON locations
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
