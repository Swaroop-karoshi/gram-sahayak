-- 0007_assessments.sql
CREATE TABLE scheme_assessments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  profile_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  input_snapshot JSONB NOT NULL,
  locale TEXT NOT NULL DEFAULT 'kn',
  is_helper_mode BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE assessment_results (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  assessment_id UUID NOT NULL REFERENCES scheme_assessments(id) ON DELETE CASCADE,
  scheme_id UUID NOT NULL REFERENCES schemes(id) ON DELETE CASCADE,
  rule_set_version INTEGER NOT NULL DEFAULT 1,
  status eligibility_status_enum NOT NULL,
  satisfied_count INTEGER NOT NULL DEFAULT 0,
  total_mandatory_count INTEGER NOT NULL DEFAULT 0,
  explanation_snapshot JSONB NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
