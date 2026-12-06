import { NextRequest } from 'next/server';
import { getCenters } from '@/services/center.service';
import { apiSuccess } from '@/lib/security/api-response';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const taluk = searchParams.get('taluk') || undefined;
  const centerType = searchParams.get('type') || undefined;
  const search = searchParams.get('search') || undefined;

  const centers = await getCenters({ taluk, centerType, search });
  return apiSuccess(centers, {
    page: 1,
    pageSize: centers.length,
    total: centers.length,
  });
}
