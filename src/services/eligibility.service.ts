import {
  evaluateScheme,
  rankEvaluationResults,
  type ApplicantProfile,
  type SchemeEvaluationResult,
} from '@/engine';
import { getSchemes } from './scheme.service';

export async function evaluateProfileAgainstSchemes(
  profile: ApplicantProfile
): Promise<SchemeEvaluationResult[]> {
  const schemes = await getSchemes({ includeUnverified: false });
  const results = schemes.map((scheme) => evaluateScheme(scheme, profile));
  return rankEvaluationResults(results);
}
