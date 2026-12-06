import type {
  EngineScheme,
  FamilyMemberInput,
  SchemeEvaluationResult,
} from './types';
import { evaluateScheme } from './evaluator';
import { rankEvaluationResults } from './scoring';

const STATUS_PRIORITY: Record<SchemeEvaluationResult['status'], number> = {
  potentially_eligible: 0,
  needs_more_info: 1,
  not_currently_eligible: 2,
};

/**
 * Evaluates a list of schemes across multiple family members while respecting
 * household-level de-duplication (`benefit_level === 'household'` or `max_per_household`).
 */
export function evaluateHousehold(
  schemes: EngineScheme[],
  members: FamilyMemberInput[],
  now: Date = new Date()
): SchemeEvaluationResult[] {
  if (members.length === 0) {
    return [];
  }

  const aggregated: SchemeEvaluationResult[] = [];

  for (const scheme of schemes) {
    const memberResults = members.map((member) => ({
      memberId: member.id,
      result: evaluateScheme(scheme, member.profile, now),
    }));

    // Pick best status across members
    memberResults.sort((a, b) => STATUS_PRIORITY[a.result.status] - STATUS_PRIORITY[b.result.status]);
    const best = memberResults[0];
    if (!best) continue;

    const qualifyingMembers = memberResults
      .filter((m) => m.result.status === 'potentially_eligible')
      .map((m) => m.memberId);

    const matchedMemberIds =
      scheme.benefit_level === 'household' || scheme.max_per_household === 1
        ? qualifyingMembers.slice(0, Math.max(1, scheme.max_per_household || 1))
        : qualifyingMembers;

    aggregated.push({
      ...best.result,
      matched_member_ids: matchedMemberIds.length > 0 ? matchedMemberIds : [best.memberId],
    });
  }

  return rankEvaluationResults(aggregated);
}
