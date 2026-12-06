'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/lib/localization/routing';
import { LanguageSwitcher } from './LanguageSwitcher';

export function Footer() {
  const tApp = useTranslations('app');
  const tFooter = useTranslations('footer');

  return (
    <footer className="mt-auto border-t border-forest-100 bg-forest-900 text-forest-50 no-print">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-white">{tApp('name')}</h2>
            <p className="text-sm text-forest-200 leading-relaxed">{tApp('tagline')}</p>
            <div className="pt-1">
              <LanguageSwitcher />
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-forest-300">
              Platform
            </h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="hover:underline">{tFooter('about')}</Link></li>
              <li><Link href="/how-it-works" className="hover:underline">{tFooter('howItWorks')}</Link></li>
              <li><Link href="/help" className="hover:underline">{tFooter('help')}</Link></li>
              <li><Link href="/contact" className="hover:underline">{tFooter('contact')}</Link></li>
            </ul>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-forest-300">
              Trust & Transparency
            </h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/data-sources" className="hover:underline">{tFooter('dataSources')}</Link></li>
              <li><Link href="/privacy" className="hover:underline">{tFooter('privacy')}</Link></li>
              <li><Link href="/terms" className="hover:underline">{tFooter('terms')}</Link></li>
              <li><Link href="/accessibility" className="hover:underline">{tFooter('accessibility')}</Link></li>
            </ul>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-forest-300">
              Official Portals
            </h3>
            <ul className="space-y-2 text-sm text-forest-200">
              <li>
                <a href="https://sevasindhu.karnataka.gov.in" target="_blank" rel="noopener noreferrer" className="hover:underline">
                  Seva Sindhu Karnataka ↗
                </a>
              </li>
              <li>
                <a href="https://myscheme.gov.in" target="_blank" rel="noopener noreferrer" className="hover:underline">
                  myScheme India ↗
                </a>
              </li>
              <li>
                <a href="https://belagavi.nic.in" target="_blank" rel="noopener noreferrer" className="hover:underline">
                  Belagavi District Portal ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-forest-800 pt-6 text-xs sm:text-sm text-forest-200 leading-relaxed">
          <p>{tApp('notGovDisclaimer')}</p>
        </div>
      </div>
    </footer>
  );
}
