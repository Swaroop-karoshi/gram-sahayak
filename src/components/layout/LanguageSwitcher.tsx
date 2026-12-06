'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/lib/localization/routing';
import { Languages } from 'lucide-react';

export function LanguageSwitcher() {
  const locale = useLocale() as 'en' | 'kn';
  const pathname = usePathname();
  const router = useRouter();

  const toggleLocale = () => {
    const nextLocale = locale === 'kn' ? 'en' : 'kn';
    const search = typeof window !== 'undefined' ? window.location.search : '';
    router.replace(`${pathname}${search}`, { locale: nextLocale });
  };

  return (
    <button
      type="button"
      onClick={toggleLocale}
      aria-label={locale === 'kn' ? 'Switch to English' : 'ಕನ್ನಡಕ್ಕೆ ಬದಲಿಸಿ'}
      className="inline-flex items-center gap-2 rounded-xl border-2 border-forest-200 bg-forest-50 px-3.5 py-2 text-sm font-bold text-forest-800 hover:bg-forest-100 transition-colors min-h-[44px]"
    >
      <Languages className="h-4 w-4 text-saffron-500" aria-hidden="true" />
      <span>{locale === 'kn' ? 'English' : 'ಕನ್ನಡ'}</span>
    </button>
  );
}
