import { NextRequest } from 'next/server';
import { getSchemeBySlug } from '@/services/scheme.service';
import { apiError, apiSuccess } from '@/lib/security/api-response';

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const scheme = await getSchemeBySlug(id);
  if (!scheme) {
    return apiError('NOT_FOUND', 'Scheme not found', 404);
  }
  return apiSuccess(scheme);
}
