'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { getDocumentsForSchemes } from '@/lib/documents';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ListenButton } from '@/components/common/ListenButton';
import { Printer, ShieldAlert } from 'lucide-react';
import { cn } from '@/lib/utils';

type DocStatus = 'available' | 'not_available' | 'need_help';
const CHECKLIST_KEY = 'gramsahayak_doc_checklist_v1';

function DocumentsChecklistContent() {
  const locale = useLocale() as 'en' | 'kn';
  const t = useTranslations('documents');
  const tApp = useTranslations('app');
  const searchParams = useSearchParams();

  const schemesParam = searchParams.get('schemes') || '';
  const schemeSlugs = schemesParam ? schemesParam.split(',').filter(Boolean) : [];
  const docs = getDocumentsForSchemes(schemeSlugs);

  const [statuses, setStatuses] = useState<Record<string, DocStatus>>({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CHECKLIST_KEY);
      if (saved) setStatuses(JSON.parse(saved));
    } catch {
      // Ignore
    }
  }, []);

  const updateStatus = (code: string, status: DocStatus) => {
    const next = { ...statuses, [code]: status };
    setStatuses(next);
    localStorage.setItem(CHECKLIST_KEY, JSON.stringify(next));
  };

  const availableCount = docs.filter((d) => statuses[d.code] === 'available').length;
  const readinessPct = docs.length === 0 ? 0 : Math.round((availableCount / docs.length) * 100);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4 no-print">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-forest-900">{t('title')}</h1>
          <p className="text-sm sm:text-base text-muted-foreground mt-1">{t('subtitle')}</p>
        </div>
        <div className="flex gap-2">
          <ListenButton text={`${t('title')}. ${availableCount} of ${docs.length} ready.`} />
          <Button variant="outline" size="sm" onClick={() => window.print()}>
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>{tApp('print')} / PDF</span>
          </Button>
        </div>
      </div>

      {/* Privacy Notice */}
      <div className="rounded-2xl border border-forest-200 bg-forest-50 p-4 flex items-start gap-3 text-sm text-forest-900">
        <ShieldAlert className="h-5 w-5 shrink-0 text-forest-700 mt-0.5" aria-hidden="true" />
        <p className="font-medium">{t('noUploadNotice')}</p>
      </div>

      {/* Progress Bar */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">{t('readiness')}</CardTitle>
            <span className="text-lg font-extrabold text-forest-700">
              {readinessPct}% ({availableCount}/{docs.length})
            </span>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-3 w-full rounded-full bg-forest-100 overflow-hidden">
            <div
              className="h-full bg-forest-600 transition-all duration-300"
              style={{ width: `${readinessPct}%` }}
            />
          </div>
        </CardContent>
      </Card>

      {/* Checklist Items */}
      <div className="space-y-4">
        {docs.map((doc) => {
          const current = statuses[doc.code] ?? 'not_available';
          return (
            <Card key={doc.code}>
              <CardContent className="p-5 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-bold text-forest-900">
                      {locale === 'kn' ? doc.name_kn : doc.name_en}
                    </h3>
                    <p className="text-sm text-slate-600">
                      {locale === 'kn' ? doc.description_kn : doc.description_en}
                    </p>
                  </div>
                  <Badge variant={doc.is_mandatory ? 'default' : 'outline'}>
                    {doc.is_mandatory
                      ? locale === 'kn'
                        ? 'ಕಡ್ಡಾಯ'
                        : 'Required'
                      : locale === 'kn'
                        ? 'ಐಚ್ಛಿಕ'
                        : 'Optional'}
                  </Badge>
                </div>

                <p className="text-xs sm:text-sm text-forest-800">
                  <strong>{t('whereToObtain')}:</strong>{' '}
                  {locale === 'kn' ? doc.where_to_obtain_kn : doc.where_to_obtain_en}
                </p>

                <div className="flex flex-wrap gap-1.5 items-center text-xs text-muted-foreground">
                  <strong>{t('neededFor')}:</strong>
                  {doc.neededFor.map((s) => (
                    <Badge key={s.slug} variant="outline" className="text-xs">
                      {locale === 'kn' ? s.title_kn : s.title_en}
                    </Badge>
                  ))}
                </div>

                <div className="grid grid-cols-3 gap-2 pt-2 no-print">
                  {(
                    [
                      { id: 'available', label: t('available'), active: 'bg-green-600 text-white border-green-600' },
                      { id: 'not_available', label: t('notAvailable'), active: 'bg-slate-700 text-white border-slate-700' },
                      { id: 'need_help', label: t('needHelp'), active: 'bg-amber-600 text-white border-amber-600' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => updateStatus(doc.code, opt.id)}
                      className={cn(
                        'rounded-xl border py-2.5 px-2 text-xs sm:text-sm font-bold min-h-[44px] transition-colors',
                        current === opt.id ? opt.active : 'bg-white border-forest-200 text-forest-900'
                      )}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

export default function DocumentsChecklistPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-4xl px-4 py-8">Loading checklist...</div>}>
      <DocumentsChecklistContent />
    </Suspense>
  );
}
