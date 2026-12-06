export type LandUnit = 'acre' | 'guntha' | 'hectare';

export type RationCardType = 'AAY' | 'BPL' | 'PHH' | 'APL' | 'none' | 'unknown';

export type RuleOperator =
  | 'eq'
  | 'neq'
  | 'in'
  | 'not_in'
  | 'gte'
  | 'lte'
  | 'between'
  | 'exists'
  | 'boolean';

export type RuleType = 'mandatory' | 'exclusion' | 'preferred' | 'verification_only';

export type GroupLogic = 'all_of' | 'any_of';

export type ConditionEvalState = 'satisfied' | 'failed' | 'unknown' | 'needs_verification';

export type EligibilityResultClass =
  | 'potentially_eligible'
  | 'needs_more_info'
  | 'not_currently_eligible';

export interface ApplicantProfile {
  state?: string;
  district?: string;
  taluk?: string;
  is_rural?: boolean;
  age?: number | null;
  gender?: 'male' | 'female' | 'other' | 'prefer_not_to_say' | null;
  social_category?: 'general' | 'obc' | 'sc' | 'st' | 'minority' | 'ews' | 'prefer_not_to_say' | null;
  occupations?: string[];
  annual_income?: number | null;
  ration_card?: RationCardType | null;
  owns_land?: boolean | null;
  land_size?: number | null;
  land_unit?: LandUnit;
  land_acres?: number | null;
  family_size?: number | null;
  has_disability?: boolean | null;
  is_widow?: boolean | null;
  is_student?: boolean | null;
  is_woman_head_of_household?: boolean | null;
  is_unemployed_graduate_180d?: boolean | null;
  is_income_tax_payer?: boolean | null;
  is_govt_employee?: boolean | null;
  is_gst_filer?: boolean | null;
  receiving_other_pension?: boolean | null;
  [key: string]: unknown;
}

export interface FamilyMemberInput {
  id: string;
  display_label: string;
  relationship: string;
  profile: ApplicantProfile;
}

export interface SchemeRule {
  id: string;
  field: string;
  operator: RuleOperator;
  value: unknown;
  rule_type: RuleType;
  weight?: number;
  explanation_en: string;
  explanation_kn: string;
  source_reference?: string;
}

export interface RuleGroup {
  id: string;
  logic: GroupLogic;
  rule_type: RuleType;
  rules: SchemeRule[];
  groups?: RuleGroup[];
}

export interface EngineScheme {
  id: string;
  slug: string;
  category_slug: string;
  title_en: string;
  title_kn: string;
  benefit_summary_en: string;
  benefit_summary_kn: string;
  benefit_level: 'individual' | 'household';
  max_per_household: number;
  applicable_states: string[];
  applicable_districts: string[];
  is_active: boolean;
  verification_status: 'draft' | 'pending_verification' | 'verified' | 'published' | 'needs_update' | 'archived';
  valid_from?: string | null;
  valid_until?: string | null;
  official_url?: string | null;
  last_verified_at?: string | null;
  rules: SchemeRule[];
  rule_groups?: RuleGroup[];
  verification_items_en: string[];
  verification_items_kn: string[];
}

export interface EvaluatedCondition {
  ruleId: string;
  field: string;
  rule_type: RuleType;
  state: ConditionEvalState;
  explanation_en: string;
  explanation_kn: string;
}

export interface SchemeEvaluationResult {
  schemeId: string;
  slug: string;
  category_slug: string;
  title_en: string;
  title_kn: string;
  benefit_summary_en: string;
  benefit_summary_kn: string;
  official_url?: string | null;
  last_verified_at?: string | null;
  verification_status: EngineScheme['verification_status'];
  status: EligibilityResultClass;
  satisfied_count: number;
  total_mandatory_count: number;
  /** Transparent ratio (0-100): Profile match indicator — not a probability of approval */
  match_indicator_pct: number;
  conditions: EvaluatedCondition[];
  missing_fields: string[];
  exclusion_reasons_en: string[];
  exclusion_reasons_kn: string[];
  verification_required_en: string[];
  verification_required_kn: string[];
  matched_member_ids?: string[];
}
