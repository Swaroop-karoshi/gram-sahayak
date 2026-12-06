import { describe, it, expect } from 'vitest';
import { evaluateCondition, evaluateHousehold, rankEvaluationResults, type EngineScheme } from '@/engine';

describe('Condition operators & edge cases', () => {
  it('handles eq, neq, not_in, exists, and verification_only', () => {
    expect(
      evaluateCondition(
        {
          id: 'c1',
          field: 'gender',
          operator: 'neq',
          value: 'male',
          rule_type: 'mandatory',
          explanation_en: 'Not male',
          explanation_kn: 'ಪುರುಷರಲ್ಲ',
        },
        { gender: 'female' }
      ).state
    ).toBe('satisfied');

    expect(
      evaluateCondition(
        {
          id: 'c2',
          field: 'ration_card',
          operator: 'not_in',
          value: ['APL'],
          rule_type: 'mandatory',
          explanation_en: 'Non-APL',
          explanation_kn: 'APL ಅಲ್ಲ',
        },
        { ration_card: 'BPL' }
      ).state
    ).toBe('satisfied');

    expect(
      evaluateCondition(
        {
          id: 'c3',
          field: 'taluk',
          operator: 'exists',
          value: true,
          rule_type: 'mandatory',
          explanation_en: 'Taluk provided',
          explanation_kn: 'ತಾಲ್ಲೂಕು',
        },
        { taluk: undefined }
      ).state
    ).toBe('failed');

    expect(
      evaluateCondition(
        {
          id: 'c4',
          field: 'ekyc',
          operator: 'boolean',
          value: true,
          rule_type: 'verification_only',
          explanation_en: 'eKYC check',
          explanation_kn: 'ಇ-ಕೆವೈಸಿ',
        },
        {}
      ).state
    ).toBe('needs_verification');
  });

  it('handles empty household members and individual benefit_level', () => {
    const scheme: EngineScheme = {
      id: 's-ind',
      slug: 'ssp',
      category_slug: 'students',
      title_en: 'SSP Scholarship',
      title_kn: 'SSP',
      benefit_summary_en: 'Fee support',
      benefit_summary_kn: 'ಶುಲ್ಕ',
      benefit_level: 'individual',
      max_per_household: 5,
      applicable_states: ['Karnataka'],
      applicable_districts: ['ALL'],
      is_active: true,
      verification_status: 'published',
      rules: [
        {
          id: 'r-stu',
          field: 'occupations',
          operator: 'in',
          value: ['student'],
          rule_type: 'mandatory',
          explanation_en: 'Student',
          explanation_kn: 'ವಿದ್ಯಾರ್ಥಿ',
        },
      ],
      verification_items_en: [],
      verification_items_kn: [],
    };

    expect(evaluateHousehold([scheme], [])).toEqual([]);

    const res = evaluateHousehold(
      [scheme],
      [
        { id: 'm1', display_label: 'S1', relationship: 'child', profile: { occupations: ['student'] } },
        { id: 'm2', display_label: 'S2', relationship: 'child', profile: { occupations: ['student'] } },
      ]
    );
    expect(res[0]?.matched_member_ids).toEqual(['m1', 'm2']);
  });

  it('breaks ranking ties by match_indicator_pct then title_en', () => {
    const a = {
      schemeId: 'a',
      slug: 'a',
      category_slug: 'agriculture',
      title_en: 'Alpha',
      title_kn: 'A',
      benefit_summary_en: '',
      benefit_summary_kn: '',
      verification_status: 'published' as const,
      status: 'potentially_eligible' as const,
      satisfied_count: 1,
      total_mandatory_count: 1,
      match_indicator_pct: 80,
      conditions: [],
      missing_fields: [],
      exclusion_reasons_en: [],
      exclusion_reasons_kn: [],
      verification_required_en: [],
      verification_required_kn: [],
    };
    const b = { ...a, schemeId: 'b', title_en: 'Beta', match_indicator_pct: 100 };
    const c = { ...a, schemeId: 'c', title_en: 'Gamma', match_indicator_pct: 80 };
    const ranked = rankEvaluationResults([c, a, b]);
    expect(ranked.map((x) => x.schemeId)).toEqual(['b', 'a', 'c']);
  });
});
