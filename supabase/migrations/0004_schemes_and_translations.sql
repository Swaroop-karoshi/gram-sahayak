-- 0004_schemes_and_translations.sql
CREATE TABLE scheme_categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT NOT NULL UNIQUE,
  name_en TEXT NOT NULL,
  name_kn TEXT NOT NULL,
  icon_name TEXT NOT NULL DEFAULT 'FileText',
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE schemes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT NOT NULL UNIQUE,
  category_id UUID NOT NULL REFERENCES scheme_categories(id),
  government_level TEXT NOT NULL CHECK (government_level IN ('central', 'state', 'joint')),
  applicable_states TEXT[] NOT NULL DEFAULT ARRAY['Karnataka'],
  applicable_districts TEXT[] NOT NULL DEFAULT ARRAY['ALL'],
  department_en TEXT NOT NULL,
  department_kn TEXT NOT NULL,
  official_url TEXT,
  benefit_type TEXT NOT NULL DEFAULT 'financial',
  benefit_level TEXT NOT NULL DEFAULT 'individual' CHECK (benefit_level IN ('individual', 'household')),
  max_per_household INTEGER DEFAULT 1,
  rule_set_version INTEGER NOT NULL DEFAULT 1,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  valid_from DATE,
  valid_until DATE,
  verification_status verification_status_enum NOT NULL DEFAULT 'draft',
  last_verified_at TIMESTAMPTZ,
  verified_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE scheme_translations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  scheme_id UUID NOT NULL REFERENCES schemes(id) ON DELETE CASCADE,
  locale TEXT NOT NULL CHECK (locale IN ('en', 'kn')),
  title TEXT NOT NULL,
  short_description TEXT NOT NULL,
  detailed_description TEXT NOT NULL,
  benefit_summary TEXT NOT NULL,
  how_to_apply_steps JSONB NOT NULL DEFAULT '[]'::jsonb,
  offline_instructions TEXT,
  kn_review_status kn_review_status_enum NOT NULL DEFAULT 'needs_review',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (scheme_id, locale)
);

CREATE TRIGGER trg_schemes_updated_at
  BEFORE UPDATE ON schemes
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TRIGGER trg_scheme_translations_updated_at
  BEFORE UPDATE ON scheme_translations
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
