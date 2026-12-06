import type { ApplicantProfile, ConditionEvalState, EvaluatedCondition, SchemeRule } from './types';
import { convertToAcres } from './units';

export function normalizeProfile(profile: ApplicantProfile): ApplicantProfile {
  const normalized: ApplicantProfile = { ...profile };

  if (normalized.land_acres === undefined || normalized.land_acres === null) {
    if (normalized.land_size !== undefined && normalized.land_size !== null) {
      normalized.land_acres = convertToAcres(normalized.land_size, normalized.land_unit ?? 'acre');
    }
  }

  return normalized;
}

function isMissingValue(val: unknown): boolean {
  if (val === undefined || val === null || val === '' || val === 'prefer_not_to_say' || val === 'unknown') {
    return true;
  }
  if (Array.isArray(val) && val.length === 0) {
    return true;
  }
  return false;
}

export function evaluateCondition(rule: SchemeRule, rawProfile: ApplicantProfile): EvaluatedCondition {
  const profile = normalizeProfile(rawProfile);

  if (rule.rule_type === 'verification_only') {
    return {
      ruleId: rule.id,
      field: rule.field,
      rule_type: rule.rule_type,
      state: 'needs_verification',
      explanation_en: rule.explanation_en,
      explanation_kn: rule.explanation_kn,
    };
  }

  const fieldValue = profile[rule.field];

  // For exclusion rules, missing optional boolean flags (e.g., is_income_tax_payer not explicitly answered)
  // should not block eligibility; they become verification_required items rather than failing.
  if (isMissingValue(fieldValue)) {
    if (rule.operator === 'exists') {
      return {
        ruleId: rule.id,
        field: rule.field,
        rule_type: rule.rule_type,
        state: 'failed',
        explanation_en: rule.explanation_en,
        explanation_kn: rule.explanation_kn,
      };
    }
    return {
      ruleId: rule.id,
      field: rule.field,
      rule_type: rule.rule_type,
      state: 'unknown',
      explanation_en: rule.explanation_en,
      explanation_kn: rule.explanation_kn,
    };
  }

  let matched = false;

  switch (rule.operator) {
    case 'eq':
      matched = fieldValue === rule.value;
      break;
    case 'neq':
      matched = fieldValue !== rule.value;
      break;
    case 'boolean':
      matched = Boolean(fieldValue) === Boolean(rule.value);
      break;
    case 'exists':
      matched = !isMissingValue(fieldValue);
      break;
    case 'in': {
      const allowed = Array.isArray(rule.value) ? rule.value : [rule.value];
      if (Array.isArray(fieldValue)) {
        matched = fieldValue.some((item) => allowed.includes(item));
      } else {
        matched = allowed.includes(fieldValue);
      }
      break;
    }
    case 'not_in': {
      const disallowed = Array.isArray(rule.value) ? rule.value : [rule.value];
      if (Array.isArray(fieldValue)) {
        matched = !fieldValue.some((item) => disallowed.includes(item));
      } else {
        matched = !disallowed.includes(fieldValue);
      }
      break;
    }
    case 'gte': {
      const num = Number(fieldValue);
      const target = Number(rule.value);
      matched = !Number.isNaN(num) && !Number.isNaN(target) && num >= target;
      break;
    }
    case 'lte': {
      const num = Number(fieldValue);
      const target = Number(rule.value);
      matched = !Number.isNaN(num) && !Number.isNaN(target) && num <= target;
      break;
    }
    case 'between': {
      const num = Number(fieldValue);
      if (Array.isArray(rule.value) && rule.value.length === 2) {
        const min = Number(rule.value[0]);
        const max = Number(rule.value[1]);
        matched = !Number.isNaN(num) && num >= min && num <= max;
      }
      break;
    }
  }

  const state: ConditionEvalState = matched ? 'satisfied' : 'failed';

  return {
    ruleId: rule.id,
    field: rule.field,
    rule_type: rule.rule_type,
    state,
    explanation_en: rule.explanation_en,
    explanation_kn: rule.explanation_kn,
  };
}
