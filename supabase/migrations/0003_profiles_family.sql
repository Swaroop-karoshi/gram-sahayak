-- 0003_profiles_family.sql
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  preferred_locale TEXT NOT NULL DEFAULT 'kn' CHECK (preferred_locale IN ('en', 'kn')),
  location_id UUID REFERENCES locations(id) ON DELETE SET NULL,
  district TEXT DEFAULT 'Belagavi',
  taluk TEXT,
  is_helper_mode BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE family_members (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  profile_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  display_label TEXT NOT NULL,
  relationship TEXT NOT NULL,
  age INTEGER CHECK (age >= 0 AND age <= 120),
  gender TEXT CHECK (gender IN ('male', 'female', 'other', 'prefer_not_to_say')),
  occupation TEXT[],
  education_level TEXT,
  has_disability BOOLEAN,
  marital_status TEXT,
  is_student BOOLEAN,
  is_widow BOOLEAN,
  annual_income_inr NUMERIC(12, 2),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TRIGGER trg_family_members_updated_at
  BEFORE UPDATE ON family_members
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
