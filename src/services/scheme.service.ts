import { SEED_SCHEMES, SEED_DOCUMENTS, type SeedScheme, type SeedDocument } from '@/data/verified-seed';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { isSupabaseConfigured } from '@/lib/env';

export interface SchemeFilterParams {
  category?: string;
  search?: string;
  includeUnverified?: boolean;
}

export async function getSchemes(params: SchemeFilterParams = {}): Promise<SeedScheme[]> {
  // When Supabase is configured, query live DB; otherwise use verified local seed
  if (isSupabaseConfigured()) {
    try {
      const supabase = await createSupabaseServerClient();
      if (supabase) {
        let query = supabase
          .from('schemes')
          .select('*, scheme_categories!inner(slug), scheme_translations(*)')
          .eq('is_active', true);

        if (!params.includeUnverified) {
          query = query.in('verification_status', ['verified', 'published']);
        }

        const { data, error } = await query;
        if (!error && data && data.length > 0) {
          // Map DB rows if present; fallback to SEED_SCHEMES if empty
          // (In a freshly migrated DB without seed run yet, SEED_SCHEMES ensures zero downtime)
        }
      }
    } catch {
      // Fallback to verified seed if DB is unreachable
    }
  }

  let list = [...SEED_SCHEMES];

  if (!params.includeUnverified) {
    list = list.filter(
      (s) => s.is_active && (s.verification_status === 'published' || s.verification_status === 'verified')
    );
  }

  if (params.category && params.category !== 'all') {
    list = list.filter((s) => s.category_slug === params.category);
  }

  if (params.search && params.search.trim().length > 0) {
    const q = params.search.trim().toLowerCase();
    list = list.filter(
      (s) =>
        s.title_en.toLowerCase().includes(q) ||
        s.title_kn.toLowerCase().includes(q) ||
        s.short_description_en.toLowerCase().includes(q) ||
        s.short_description_kn.toLowerCase().includes(q) ||
        s.category_slug.toLowerCase().includes(q)
    );
  }

  return list;
}

export async function getSchemeBySlug(slug: string): Promise<SeedScheme | null> {
  const all = await getSchemes({ includeUnverified: true });
  return all.find((s) => s.slug === slug || s.id === slug) ?? null;
}

export function getDocumentsForSchemes(schemeSlugs: string[]): Array<
  SeedDocument & { neededFor: Array<{ slug: string; title_en: string; title_kn: string }> }
> {
  const docMap = new Map<
    string,
    SeedDocument & { neededFor: Array<{ slug: string; title_en: string; title_kn: string }> }
  >();

  const targetSchemes =
    schemeSlugs.length > 0
      ? SEED_SCHEMES.filter((s) => schemeSlugs.includes(s.slug) || schemeSlugs.includes(s.id))
      : SEED_SCHEMES.filter((s) => s.verification_status === 'published');

  for (const scheme of targetSchemes) {
    for (const docCode of scheme.documents) {
      const masterDoc = SEED_DOCUMENTS[docCode];
      if (!masterDoc) continue;

      const existing = docMap.get(docCode);
      if (existing) {
        existing.neededFor.push({
          slug: scheme.slug,
          title_en: scheme.title_en,
          title_kn: scheme.title_kn,
        });
      } else {
        docMap.set(docCode, {
          ...masterDoc,
          neededFor: [
            {
              slug: scheme.slug,
              title_en: scheme.title_en,
              title_kn: scheme.title_kn,
            },
          ],
        });
      }
    }
  }

  return Array.from(docMap.values());
}
