import type {
  ApplicantProfile,
  ConditionEvalState,
  EligibilityResultClass,
  EngineScheme,
  EvaluatedCondition,
  RuleGroup,
  SchemeEvaluationResult,
} from './types';
import { evaluateCondition, normalizeProfile } from './conditions';

function isSchemeWithinValidity(scheme: EngineScheme, now: Date): boolean {
  if (!scheme.is_active) return false;
  if (scheme.valid_from) {
    const from = new Date(scheme.valid_from);
    if (!Number.isNaN(from.getTime()) && now < from) return false;
  }
  if (scheme.valid_until) {
    const until = new Date(scheme.valid_until);
    if (!Number.isNaN(until.getTime()) && now > until) return false;
  }
  return true;
}

function isWithinGeography(scheme: EngineScheme, profile: ApplicantProfile): boolean {
  const state = (profile.state || 'Karnataka').toLowerCase();
  const stateMatch =
    scheme.applicable_states.length === 0 ||
    scheme.applicable_states.some((s) => s.toLowerCase() === 'all' || s.toLowerCase() === state);

  if (!stateMatch) return false;

  const district = (profile.district || 'Belagavi').toLowerCase();
  const districtMatch =
    scheme.applicable_districts.length === 0 ||
    scheme.applicable_districts.some(
      (d) => d.toLowerCase() === 'all' || d.toLowerCase() === district
    );

  return districtMatch;
}

function evaluateGroup(
  group: RuleGroup,
  profile: ApplicantProfile,
  collected: EvaluatedCondition[]
): ConditionEvalState {
  const childStates: ConditionEvalState[] = [];

  for (const rule of group.rules) {
    const res = evaluateCondition(rule, profile);
    collected.push(res);
    childStates.push(res.state);
  }

  for (const subGroup of group.groups ?? []) {
    childStates.push(evaluateGroup(subGroup, profile, collected));
  }

  if (childStates.length === 0) return 'satisfied';

  if (group.logic === 'all_of') {
    if (childStates.includes('failed')) return 'failed';
    if (childStates.includes('unknown')) return 'unknown';
    return 'satisfied';
  }

  // any_of
  if (childStates.includes('satisfied')) return 'satisfied';
  if (childStates.includes('unknown')) return 'unknown';
  return 'failed';
}

export function evaluateScheme(
  scheme: EngineScheme,
  rawProfile: ApplicantProfile,
  now: Date = new Date()
): SchemeEvaluationResult {
  const profile = normalizeProfile(rawProfile);
  const conditions: EvaluatedCondition[] = [];
  const exclusionReasonsEn: string[] = [];
  const exclusionReasonsKn: string[] = [];

  const verificationRequiredEn = [...scheme.verification_items_en];
  const verificationRequiredKn = [...scheme.verification_items_kn];

  // 1. Verification gate: unverified/unpublished schemes cannot be marked potentially_eligible
  const isVerifiedAndPublished =
    scheme.verification_status === 'published' || scheme.verification_status === 'verified';

  if (!isVerifiedAndPublished) {
    return {
      schemeId: scheme.id,
      slug: scheme.slug,
      category_slug: scheme.category_slug,
      title_en: scheme.title_en,
      title_kn: scheme.title_kn,
      benefit_summary_en: scheme.benefit_summary_en,
      benefit_summary_kn: scheme.benefit_summary_kn,
      official_url: scheme.official_url,
      last_verified_at: scheme.last_verified_at,
      verification_status: scheme.verification_status,
      status: 'needs_more_info',
      satisfied_count: 0,
      total_mandatory_count: 0,
      match_indicator_pct: 0,
      conditions: [],
      missing_fields: [],
      exclusion_reasons_en: [],
      exclusion_reasons_kn: [],
      verification_required_en: [
        'This scheme is awaiting official verification. Please check the official portal.',
      ],
      verification_required_kn: [
        'ಈ ಯೋಜನೆಯ ವಿವರಗಳು ಅಧಿಕೃತ ಪರಿಶೀಲನೆಗಾಗಿ ಕಾಯುತ್ತಿವೆ. ದಯವಿಟ್ಟು ಅಧಿಕೃತ ಜಾಲತಾಣವನ್ನು ಪರಿಶೀಲಿಸಿ.',
      ],
    };
  }

  // 2. Validity dates & active status
  if (!isSchemeWithinValidity(scheme, now)) {
    return {
      schemeId: scheme.id,
      slug: scheme.slug,
      category_slug: scheme.category_slug,
      title_en: scheme.title_en,
      title_kn: scheme.title_kn,
      benefit_summary_en: scheme.benefit_summary_en,
      benefit_summary_kn: scheme.benefit_summary_kn,
      official_url: scheme.official_url,
      last_verified_at: scheme.last_verified_at,
      verification_status: scheme.verification_status,
      status: 'not_currently_eligible',
      satisfied_count: 0,
      total_mandatory_count: 1,
      match_indicator_pct: 0,
      conditions: [],
      missing_fields: [],
      exclusion_reasons_en: ['This scheme is currently inactive or its application window has closed.'],
      exclusion_reasons_kn: ['ಈ ಯೋಜನೆ ಪ್ರಸ್ತುತ ಸಕ್ರಿಯವಾಗಿಲ್ಲ ಅಥವಾ ಅರ್ಜಿ ಅವಧಿ ಮುಗಿದಿದೆ.'],
      verification_required_en: verificationRequiredEn,
      verification_required_kn: verificationRequiredKn,
    };
  }

  // 3. Geography check
  if (!isWithinGeography(scheme, profile)) {
    return {
      schemeId: scheme.id,
      slug: scheme.slug,
      category_slug: scheme.category_slug,
      title_en: scheme.title_en,
      title_kn: scheme.title_kn,
      benefit_summary_en: scheme.benefit_summary_en,
      benefit_summary_kn: scheme.benefit_summary_kn,
      official_url: scheme.official_url,
      last_verified_at: scheme.last_verified_at,
      verification_status: scheme.verification_status,
      status: 'not_currently_eligible',
      satisfied_count: 0,
      total_mandatory_count: 1,
      match_indicator_pct: 0,
      conditions: [],
      missing_fields: [],
      exclusion_reasons_en: [
        `This scheme applies only to ${scheme.applicable_states.join(', ')} (${scheme.applicable_districts.join(', ')}).`,
      ],
      exclusion_reasons_kn: [
        `ಈ ಯೋಜನೆ ${scheme.applicable_states.join(', ')} (${scheme.applicable_districts.join(', ')}) ಪ್ರದೇಶಕ್ಕೆ ಮಾತ್ರ ಅನ್ವಯಿಸುತ್ತದೆ.`,
      ],
      verification_required_en: verificationRequiredEn,
      verification_required_kn: verificationRequiredKn,
    };
  }

  // 4. Evaluate flat rules
  let mandatoryFailed = false;
  let mandatoryUnknown = false;
  let exclusionTriggered = false;
  let satisfiedMandatory = 0;
  let totalMandatory = 0;
  const missingFields = new Set<string>();

  for (const rule of scheme.rules) {
    const evaluated = evaluateCondition(rule, profile);
    conditions.push(evaluated);

    if (rule.rule_type === 'exclusion') {
      if (evaluated.state === 'satisfied') {
        exclusionTriggered = true;
        exclusionReasonsEn.push(rule.explanation_en);
        exclusionReasonsKn.push(rule.explanation_kn);
      } else if (evaluated.state === 'unknown') {
        verificationRequiredEn.push(`Confirm exclusion check: ${rule.explanation_en}`);
        verificationRequiredKn.push(`ಹೊರತುಪಡಿಸುವಿಕೆ ಪರಿಶೀಲಿಸಿ: ${rule.explanation_kn}`);
      }
      continue;
    }

    if (rule.rule_type === 'mandatory') {
      totalMandatory += 1;
      if (evaluated.state === 'satisfied') {
        satisfiedMandatory += 1;
      } else if (evaluated.state === 'failed') {
        mandatoryFailed = true;
      } else if (evaluated.state === 'unknown') {
        mandatoryUnknown = true;
        missingFields.add(rule.field);
      }
    }
  }

  // 5. Evaluate nested rule groups
  for (const group of scheme.rule_groups ?? []) {
    const groupState = evaluateGroup(group, profile, conditions);
    if (group.rule_type === 'mandatory') {
      totalMandatory += 1;
      if (groupState === 'satisfied') {
        satisfiedMandatory += 1;
      } else if (groupState === 'failed') {
        mandatoryFailed = true;
      } else if (groupState === 'unknown') {
        mandatoryUnknown = true;
        for (const r of group.rules) {
          if (profile[r.field] === undefined || profile[r.field] === null) {
            missingFields.add(r.field);
          }
        }
      }
    } else if (group.rule_type === 'exclusion' && groupState === 'satisfied') {
      exclusionTriggered = true;
      exclusionReasonsEn.push('Matches an exclusion criteria group for this scheme.');
      exclusionReasonsKn.push('ಈ ಯೋಜನೆಯ ಹೊರತುಪಡಿಸುವಿಕೆ ನಿಯಮಗಳಿಗೆ ಒಳಪಟ್ಟಿದೆ.');
    }
  }

  // 6. Determine final deterministic class
  let status: EligibilityResultClass;
  if (exclusionTriggered || mandatoryFailed) {
    status = 'not_currently_eligible';
  } else if (mandatoryUnknown) {
    status = 'needs_more_info';
  } else {
    status = 'potentially_eligible';
  }

  const matchIndicatorPct =
    totalMandatory === 0 ? 100 : Math.round((satisfiedMandatory / totalMandatory) * 100);

  return {
    schemeId: scheme.id,
    slug: scheme.slug,
    category_slug: scheme.category_slug,
    title_en: scheme.title_en,
    title_kn: scheme.title_kn,
    benefit_summary_en: scheme.benefit_summary_en,
    benefit_summary_kn: scheme.benefit_summary_kn,
    official_url: scheme.official_url,
    last_verified_at: scheme.last_verified_at,
    verification_status: scheme.verification_status,
    status,
    satisfied_count: satisfiedMandatory,
    total_mandatory_count: totalMandatory,
    match_indicator_pct: matchIndicatorPct,
    conditions,
    missing_fields: Array.from(missingFields),
    exclusion_reasons_en: exclusionReasonsEn,
    exclusion_reasons_kn: exclusionReasonsKn,
    verification_required_en: verificationRequiredEn,
    verification_required_kn: verificationRequiredKn,
  };
}
