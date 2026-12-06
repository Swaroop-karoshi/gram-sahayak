'use client';

import { useState, useMemo } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/lib/localization/routing';
import type { SeedScheme } from '@/data/verified-seed';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, ShieldCheck, ArrowRight } from 'lucide-react';

interface SchemeBrowseClientProps {
  schemes: SeedScheme[];
  initialCategory?: string;
}

export function SchemeBrowseClient({ schemes, initialCategory = 'all' }: SchemeBrowseClientProps) {
  const locale = useLocale() as 'en' | 'kn';
  const t = useTranslations('schemes');
  const tCat = useTranslations('categories');
  const tApp = useTranslations('app');

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(initialCategory);

  const categories = ['all', 'agriculture', 'women', 'students', 'seniors', 'employment', 'food', 'healthcare'];

  const filtered = useMemo(() => {
    return schemes.filter((s) => {
      if (category !== 'all' && s.category_slug !== category) return false;
      if (!search.trim()) return true;
      const q = search.toLowerCase();
      return (
        s.title_en.toLowerCase().includes(q) ||
        s.title_kn.toLowerCase().includes(q) ||
        s.short_description_en.toLowerCase().includes(q) ||
        s.short_description_kn.toLowerCase().includes(q)
      );
    });
  }, [schemes, category, search]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-forest-900">{t('browseTitle')}</h1>
      </div>

      {/* Search & Category Filter */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-3.5 h-5 w-5 text-muted-foreground" aria-hidden="true" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t('searchPlaceholder')}
            className="pl-11"
            aria-label={t('searchPlaceholder')}
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-4 py-2 text-sm font-bold min-h-[44px] transition-colors ${
                category === cat
                  ? 'bg-forest-600 text-white'
                  : 'bg-white border border-forest-200 text-forest-800 hover:bg-forest-50'
              }`}
            >
              {cat === 'all' ? t('allCategories') : tCat(cat)}
            </button>
          ))}
        </div>
      </div>

      {/* Scheme Grid */}
      {filtered.length === 0 ? (
        <Card>
          <CardContent className="py-10 text-center text-muted-foreground">
            {locale === 'kn' ? 'ಯಾವುದೇ ಯೋಜನೆ ಕಂಡುಬಂದಿಲ್ಲ.' : 'No matching schemes found.'}
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((s) => (
            <Card key={s.id} className="flex flex-col justify-between">
              <CardHeader>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <Badge variant="default">{tCat(s.category_slug)}</Badge>
                  <Badge variant="eligible">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{tApp('verified')}</span>
                  </Badge>
                </div>
                <CardTitle className="text-lg">
                  {locale === 'kn' ? s.title_kn : s.title_en}
                </CardTitle>
                <p className="text-xs text-muted-foreground">
                  {locale === 'kn' ? s.title_en : s.title_kn}
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-slate-700 leading-relaxed">
                  {locale === 'kn' ? s.short_description_kn : s.short_description_en}
                </p>
                <div className="rounded-xl bg-forest-50 px-3 py-2 text-xs font-bold text-forest-800">
                  {locale === 'kn' ? s.benefit_summary_kn : s.benefit_summary_en}
                </div>
                <Link href={`/schemes/${s.slug}`} className="block">
                  <Button variant="outline" className="w-full">
                    <span>{locale === 'kn' ? 'ವಿವರಗಳನ್ನು ನೋಡಿ' : 'View Details'}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
