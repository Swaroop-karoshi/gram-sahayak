import { SEED_SCHEMES, SEED_DOCUMENTS, type SeedDocument } from '@/data/verified-seed';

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
