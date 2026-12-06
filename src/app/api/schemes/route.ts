import { NextRequest } from 'next/server';
import { getSchemes } from '@/services/scheme.service';
import { apiSuccess } from '@/lib/security/api-response';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category') || undefined;
  const search = searchParams.get('search') || undefined;

  const schemes = await getSchemes({ category, search });
  return apiSuccess(schemes, {
    page: 1,
    pageSize: schemes.length,
    total: schemes.length,
  });
}
