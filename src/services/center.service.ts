import { SEED_CENTERS, type SeedCenter } from '@/data/verified-seed';

export interface CenterFilterParams {
  taluk?: string;
  centerType?: string;
  search?: string;
}

export async function getCenters(params: CenterFilterParams = {}): Promise<SeedCenter[]> {
  let centers = SEED_CENTERS.filter(
    (c) => c.verification_status === 'published'
  );

  if (params.taluk && params.taluk !== 'all') {
    centers = centers.filter((c) => c.taluk.toLowerCase() === params.taluk?.toLowerCase());
  }

  if (params.centerType && params.centerType !== 'all') {
    centers = centers.filter((c) => c.center_type === params.centerType);
  }

  if (params.search && params.search.trim()) {
    const q = params.search.trim().toLowerCase();
    centers = centers.filter(
      (c) =>
        c.name_en.toLowerCase().includes(q) ||
        c.name_kn.toLowerCase().includes(q) ||
        c.taluk.toLowerCase().includes(q) ||
        c.address_en.toLowerCase().includes(q)
    );
  }

  return centers;
}
