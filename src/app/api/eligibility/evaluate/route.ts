import { NextRequest } from 'next/server';
import { evaluateRequestSchema } from '@/lib/validation/schemas';
import { evaluateProfileAgainstSchemes } from '@/services/eligibility.service';
import { apiError, apiSuccess } from '@/lib/security/api-response';
import { checkRateLimit } from '@/lib/security/rate-limit';

export async function POST(request: NextRequest) {
  const ip = request.headers.get('x-forwarded-for') ?? 'local';
  const rate = checkRateLimit(`evaluate:${ip}`, 60, 60_000);
  if (!rate.allowed) {
    return apiError('RATE_LIMITED', 'Too many requests. Please wait a moment.', 429);
  }

  try {
    const body = await request.json();
    const parsed = evaluateRequestSchema.safeParse(body);
    if (!parsed.success) {
      return apiError('VALIDATION_ERROR', parsed.error.issues[0]?.message || 'Invalid input', 400);
    }

    const results = await evaluateProfileAgainstSchemes(parsed.data.profile);
    return apiSuccess(results, {
      page: 1,
      pageSize: results.length,
      total: results.length,
    });
  } catch {
    return apiError('INTERNAL_ERROR', 'Failed to evaluate eligibility', 500);
  }
}
