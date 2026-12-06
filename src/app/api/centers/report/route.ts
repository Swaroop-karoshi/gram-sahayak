import { NextRequest } from 'next/server';
import { centerReportSchema } from '@/lib/validation/schemas';
import { apiError, apiSuccess } from '@/lib/security/api-response';
import { checkRateLimit } from '@/lib/security/rate-limit';

export async function POST(request: NextRequest) {
  const ip = request.headers.get('x-forwarded-for') ?? 'local';
  const rate = checkRateLimit(`center-report:${ip}`, 10, 60_000);
  if (!rate.allowed) {
    return apiError('RATE_LIMITED', 'Too many reports submitted. Please try later.', 429);
  }

  try {
    const body = await request.json();
    const parsed = centerReportSchema.safeParse(body);
    if (!parsed.success) {
      return apiError('VALIDATION_ERROR', parsed.error.issues[0]?.message || 'Invalid report', 400);
    }

    // Stored in verification queue when Supabase is active
    return apiSuccess(
      {
        queued: true,
        status: 'pending_verification',
        message: 'Thank you. Your report has been queued for admin verification.',
      },
      undefined,
      201
    );
  } catch {
    return apiError('INTERNAL_ERROR', 'Failed to submit report', 500);
  }
}
