import { NextRequest } from 'next/server';
import { aiChatRequestSchema } from '@/lib/validation/schemas';
import { runGroundedAssistant } from '@/lib/gemini/assistant';
import { apiError, apiSuccess } from '@/lib/security/api-response';
import { checkRateLimit } from '@/lib/security/rate-limit';

export async function POST(request: NextRequest) {
  const ip = request.headers.get('x-forwarded-for') ?? 'local';
  const rate = checkRateLimit(`ai:${ip}`, 20, 60_000);
  if (!rate.allowed) {
    return apiError('RATE_LIMITED', 'Too many assistant requests. Please wait a minute.', 429);
  }

  try {
    const body = await request.json();
    const parsed = aiChatRequestSchema.safeParse(body);
    if (!parsed.success) {
      return apiError('VALIDATION_ERROR', parsed.error.issues[0]?.message || 'Invalid query', 400);
    }

    const result = await runGroundedAssistant({
      message: parsed.data.message,
      locale: parsed.data.locale,
      schemeId: parsed.data.schemeId,
    });

    return apiSuccess(result);
  } catch {
    return apiError('INTERNAL_ERROR', 'Assistant temporarily unavailable', 500);
  }
}
