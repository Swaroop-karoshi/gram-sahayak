import { NextRequest } from 'next/server';
import { feedbackSchema } from '@/lib/validation/schemas';
import { apiError, apiSuccess } from '@/lib/security/api-response';
import { checkRateLimit } from '@/lib/security/rate-limit';

export async function POST(request: NextRequest) {
  const ip = request.headers.get('x-forwarded-for') ?? 'local';
  const rate = checkRateLimit(`feedback:${ip}`, 30, 60_000);
  if (!rate.allowed) {
    return apiError('RATE_LIMITED', 'Too many feedback submissions.', 429);
  }

  try {
    const body = await request.json();
    const parsed = feedbackSchema.safeParse(body);
    if (!parsed.success) {
      return apiError('VALIDATION_ERROR', 'Invalid feedback payload', 400);
    }

    return apiSuccess({ recorded: true }, undefined, 201);
  } catch {
    return apiError('INTERNAL_ERROR', 'Failed to record feedback', 500);
  }
}
