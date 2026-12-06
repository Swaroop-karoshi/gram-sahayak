-- 0005_eligibility_rules.sql
CREATE TABLE scheme_rule_groups (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  scheme_id UUID NOT NULL REFERENCES schemes(id) ON DELETE CASCADE,
  parent_group_id UUID REFERENCES scheme_rule_groups(id) ON DELETE CASCADE,
  logic_operator group_logic_enum NOT NULL DEFAULT 'all_of',
  rule_type rule_type_enum NOT NULL DEFAULT 'mandatory',
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE scheme_eligibility_rules (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  scheme_id UUID NOT NULL REFERENCES schemes(id) ON DELETE CASCADE,
  group_id UUID REFERENCES scheme_rule_groups(id) ON DELETE CASCADE,
  field TEXT NOT NULL,
  operator rule_operator_enum NOT NULL,
  value JSONB NOT NULL,
  rule_type rule_type_enum NOT NULL DEFAULT 'mandatory',
  weight INTEGER NOT NULL DEFAULT 1,
  explanation_en TEXT NOT NULL,
  explanation_kn TEXT NOT NULL,
  source_reference TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TRIGGER trg_scheme_eligibility_rules_updated_at
  BEFORE UPDATE ON scheme_eligibility_rules
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
