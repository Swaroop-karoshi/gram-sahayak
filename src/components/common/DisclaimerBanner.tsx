'use client';

import { useTranslations } from 'next-intl';
import { Info } from 'lucide-react';

export function DisclaimerBanner() {
  const t = useTranslations('app');

  return (
    <div className="rounded-2xl border border-forest-200 bg-forest-50/70 p-4 text-xs sm:text-sm text-forest-900 flex items-start gap-3">
      <Info className="h-5 w-5 shrink-0 text-forest-700 mt-0.5" aria-hidden="true" />
      <p className="leading-relaxed">{t('notGovDisclaimer')}</p>
    </div>
  );
}
