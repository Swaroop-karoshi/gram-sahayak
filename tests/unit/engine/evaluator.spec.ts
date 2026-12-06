import { describe, it, expect } from 'vitest';
import {
  convertToAcres,
  evaluateScheme,
  evaluateHousehold,
  rankEvaluationResults,
  type EngineScheme,
  type ApplicantProfile,
} from '@/engine';

const baseScheme: EngineScheme = {
  id: 'scheme-1',
  slug: 'pm-kisan',
  category_slug: 'agriculture',
  title_en: 'PM-KISAN',
  title_kn: 'ಪಿಎಂ-ಕಿಸಾನ್',
  benefit_summary_en: '₹6,000 per year',
  benefit_summary_kn: 'ವರ್ಷಕ್ಕೆ ₹6,000',
  benefit_level: 'household',
  max_per_household: 1,
  applicable_states: ['Karnataka'],
  applicable_districts: ['ALL'],
  is_active: true,
  verification_status: 'published',
  official_url: 'https://pmkisan.gov.in',
  last_verified_at: '2026-12-06',
  rules: [
    {
      id: 'r1',
      field: 'occupations',
      operator: 'in',
      value: ['farmer'],
      rule_type: 'mandatory',
      explanation_en: 'Must be a farmer',
      explanation_kn: 'ರೈತರಾಗಿರಬೇಕು',
    },
    {
      id: 'r2',
      field: 'land_acres',
      operator: 'gte',
      value: 0.025,
      rule_type: 'mandatory',
      explanation_en: 'Must own cultivable agricultural land',
      explanation_kn: 'ಕೃಷಿ ಜಮೀನು ಹೊಂದಿರಬೇಕು',
    },
    {
      id: 'r3',
      field: 'is_income_tax_payer',
      operator: 'boolean',
      value: true,
      rule_type: 'exclusion',
      explanation_en: 'Income tax payers are excluded',
      explanation_kn: 'ಆದಾಯ ತೆರಿಗೆ ಪಾವತಿದಾರರು ಅರ್ಹರಲ್ಲ',
    },
  ],
  verification_items_en: ['Land record (RTC/Pahani) verification', 'Aadhaar e-KYC'],
  verification_items_kn: ['ಪಹಣಿ / RTC ಪರಿಶೀಲನೆ', 'ಆಧಾರ್ ಇ-ಕೆವೈಸಿ'],
};

describe('Unit conversions', () => {
  it('converts gunthas, acres, and hectares accurately', () => {
    expect(convertToAcres(40, 'guntha')).toBe(1);
    expect(convertToAcres(80, 'guntha')).toBe(2);
    expect(convertToAcres(1, 'hectare')).toBeCloseTo(2.4711, 3);
    expect(convertToAcres(2.5, 'acre')).toBe(2.5);
    expect(convertToAcres(null, 'acre')).toBeNull();
    expect(convertToAcres(-1, 'acre')).toBeNull();
  });
});

describe('Eligibility Engine Evaluator', () => {
  it('returns potentially_eligible when all mandatory rules pass and no exclusion triggers', () => {
    const profile: ApplicantProfile = {
      state: 'Karnataka',
      district: 'Belagavi',
      occupations: ['farmer'],
      land_size: 80,
      land_unit: 'guntha',
      is_income_tax_payer: false,
    };

    const res = evaluateScheme(baseScheme, profile);
    expect(res.status).toBe('potentially_eligible');
    expect(res.satisfied_count).toBe(2);
    expect(res.total_mandatory_count).toBe(2);
    expect(res.match_indicator_pct).toBe(100);
    expect(res.verification_required_en).toContain('Land record (RTC/Pahani) verification');
  });

  it('returns not_currently_eligible when a mandatory rule fails', () => {
    const profile: ApplicantProfile = {
      state: 'Karnataka',
      district: 'Belagavi',
      occupations: ['student'],
      land_acres: 0,
    };

    const res = evaluateScheme(baseScheme, profile);
    expect(res.status).toBe('not_currently_eligible');
  });

  it('returns needs_more_info when mandatory fields are missing or prefer_not_to_say', () => {
    const profile: ApplicantProfile = {
      state: 'Karnataka',
      district: 'Belagavi',
      occupations: ['farmer'],
      land_acres: null,
    };

    const res = evaluateScheme(baseScheme, profile);
    expect(res.status).toBe('needs_more_info');
    expect(res.missing_fields).toContain('land_acres');
  });

  it('returns not_currently_eligible when outside geography', () => {
    const profile: ApplicantProfile = {
      state: 'Maharashtra',
      district: 'Kolhapur',
      occupations: ['farmer'],
      land_acres: 2,
    };

    const res = evaluateScheme(baseScheme, profile);
    expect(res.status).toBe('not_currently_eligible');
    expect(res.exclusion_reasons_en[0]).toContain('Karnataka');
  });

  it('returns not_currently_eligible when general rules pass but exclusion triggers', () => {
    const profile: ApplicantProfile = {
      state: 'Karnataka',
      district: 'Belagavi',
      occupations: ['farmer'],
      land_acres: 3,
      is_income_tax_payer: true,
    };

    const res = evaluateScheme(baseScheme, profile);
    expect(res.status).toBe('not_currently_eligible');
    expect(res.exclusion_reasons_en).toContain('Income tax payers are excluded');
  });

  it('returns not_currently_eligible when scheme is expired', () => {
    const expiredScheme: EngineScheme = {
      ...baseScheme,
      valid_until: '2020-01-01',
    };
    const res = evaluateScheme(expiredScheme, {
      state: 'Karnataka',
      district: 'Belagavi',
      occupations: ['farmer'],
      land_acres: 2,
    });
    expect(res.status).toBe('not_currently_eligible');
  });

  it('never marks unverified/draft schemes as potentially_eligible', () => {
    const draftScheme: EngineScheme = {
      ...baseScheme,
      verification_status: 'pending_verification',
    };
    const res = evaluateScheme(draftScheme, {
      state: 'Karnataka',
      district: 'Belagavi',
      occupations: ['farmer'],
      land_acres: 2,
    });
    expect(res.status).toBe('needs_more_info');
    expect(res.verification_required_en[0]).toContain('awaiting official verification');
  });

  it('handles boundary values (age & income exactly at limit)', () => {
    const pensionScheme: EngineScheme = {
      ...baseScheme,
      id: 'pension',
      slug: 'ignoaps',
      rules: [
        {
          id: 'age-min',
          field: 'age',
          operator: 'gte',
          value: 60,
          rule_type: 'mandatory',
          explanation_en: 'Age 60 or above',
          explanation_kn: 'ವಯಸ್ಸು 60 ಅಥವಾ ಹೆಚ್ಚು',
        },
        {
          id: 'inc-max',
          field: 'annual_income',
          operator: 'lte',
          value: 150000,
          rule_type: 'mandatory',
          explanation_en: 'Income <= 1,50,000',
          explanation_kn: 'ಆದಾಯ <= 1,50,000',
        },
      ],
    };

    expect(evaluateScheme(pensionScheme, { age: 60, annual_income: 150000 }).status).toBe(
      'potentially_eligible'
    );
    expect(evaluateScheme(pensionScheme, { age: 59, annual_income: 150000 }).status).toBe(
      'not_currently_eligible'
    );
    expect(evaluateScheme(pensionScheme, { age: 60, annual_income: 150001 }).status).toBe(
      'not_currently_eligible'
    );
  });

  it('evaluates nested any_of and all_of groups', () => {
    const rationScheme: EngineScheme = {
      ...baseScheme,
      id: 'anna',
      slug: 'anna-bhagya',
      rules: [],
      rule_groups: [
        {
          id: 'g1',
          logic: 'any_of',
          rule_type: 'mandatory',
          rules: [
            {
              id: 'rc1',
              field: 'ration_card',
              operator: 'eq',
              value: 'BPL',
              rule_type: 'mandatory',
              explanation_en: 'BPL card',
              explanation_kn: 'BPL ಕಾರ್ಡ್',
            },
            {
              id: 'rc2',
              field: 'ration_card',
              operator: 'eq',
              value: 'AAY',
              rule_type: 'mandatory',
              explanation_en: 'AAY card',
              explanation_kn: 'AAY ಕಾರ್ಡ್',
            },
          ],
        },
      ],
    };

    expect(evaluateScheme(rationScheme, { ration_card: 'AAY' }).status).toBe('potentially_eligible');
    expect(evaluateScheme(rationScheme, { ration_card: 'APL' }).status).toBe('not_currently_eligible');
  });

  it('deduplicates household-level benefits across multiple qualifying members', () => {
    const members = [
      {
        id: 'm1',
        display_label: 'Father',
        relationship: 'self',
        profile: { state: 'Karnataka', district: 'Belagavi', occupations: ['farmer'], land_acres: 2 },
      },
      {
        id: 'm2',
        display_label: 'Mother',
        relationship: 'spouse',
        profile: { state: 'Karnataka', district: 'Belagavi', occupations: ['farmer'], land_acres: 1 },
      },
    ];

    const householdResults = evaluateHousehold([baseScheme], members);
    expect(householdResults).toHaveLength(1);
    expect(householdResults[0]?.status).toBe('potentially_eligible');
    expect(householdResults[0]?.matched_member_ids).toHaveLength(1);
  });

  it('ranks potentially_eligible before needs_more_info and not_currently_eligible', () => {
    const r1 = evaluateScheme(baseScheme, { occupations: ['student'], land_acres: 0 });
    const r2 = evaluateScheme(baseScheme, { occupations: ['farmer'], land_acres: null });
    const r3 = evaluateScheme(baseScheme, { occupations: ['farmer'], land_acres: 2 });
    const ranked = rankEvaluationResults([r1, r2, r3]);
    expect(ranked.map((r) => r.status)).toEqual([
      'potentially_eligible',
      'needs_more_info',
      'not_currently_eligible',
    ]);
  });
});
