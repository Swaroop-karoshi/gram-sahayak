import type { EligibilityResultClass, SchemeEvaluationResult } from './types';

const STATUS_RANK: Record<EligibilityResultClass, number> = {
  potentially_eligible: 0,
  needs_more_info: 1,
  not_currently_eligible: 2,
};

export function rankEvaluationResults(results: SchemeEvaluationResult[]): SchemeEvaluationResult[] {
  return [...results].sort((a, b) => {
    const rankDiff = STATUS_RANK[a.status] - STATUS_RANK[b.status];
    if (rankDiff !== 0) return rankDiff;

    const pctDiff = b.match_indicator_pct - a.match_indicator_pct;
    if (pctDiff !== 0) return pctDiff;

    return a.title_en.localeCompare(b.title_en);
  });
}
