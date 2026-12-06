'use client';

import { useState } from 'react';
import { useTranslations, useLocale } from 'next-intl';
import { Link, usePathname } from '@/lib/localization/routing';
import { Menu, X, ShieldCheck, Search, MapPin, MessageSquare, LayoutDashboard } from 'lucide-react';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function Navbar() {
  const t = useTranslations('nav');
  const tApp = useTranslations('app');
  const locale = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const links = [
    { href: '/', label: t('home') },
    { href: '/find-schemes', label: t('findSchemes') },
    { href: '/schemes', label: t('browseSchemes'), icon: Search },
    { href: '/centers', label: t('centers'), icon: MapPin },
    { href: '/assistant', label: t('assistant'), icon: MessageSquare },
    { href: '/dashboard', label: t('dashboard'), icon: LayoutDashboard },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-forest-100 bg-white/95 backdrop-blur no-print">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 min-h-[44px]">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-600 text-white shadow-sm">
            <ShieldCheck className="h-6 w-6" aria-hidden="true" />
          </div>
          <div className="leading-tight">
            <span className="block text-lg font-extrabold tracking-tight text-forest-800">
              {tApp('name')}
            </span>
            <span className="block text-xs font-medium text-muted-foreground">
              {locale === 'kn' ? 'GramSahayak' : 'ಗ್ರಾಮ ಸಹಾಯಕ್'}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
          {links.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'rounded-xl px-3 py-2 text-sm font-semibold transition-colors min-h-[44px] inline-flex items-center',
                  active
                    ? 'bg-forest-100 text-forest-800'
                    : 'text-foreground/80 hover:bg-forest-50 hover:text-forest-800'
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <Link href="/find-schemes" className="hidden sm:inline-flex">
            <Button variant="saffron" size="sm">
              {t('findMySchemes')}
            </Button>
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-xl border border-forest-200 bg-white text-forest-800"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <nav
          aria-label="Mobile Navigation"
          className="lg:hidden border-t border-forest-100 bg-white px-4 py-4 space-y-2"
        >
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={cn(
                'flex items-center gap-3 rounded-xl px-4 py-3 text-base font-semibold min-h-[48px]',
                pathname === item.href
                  ? 'bg-forest-100 text-forest-800'
                  : 'text-foreground hover:bg-forest-50'
              )}
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-2 flex flex-col gap-2">
            <Link href="/find-schemes" onClick={() => setOpen(false)}>
              <Button variant="saffron" className="w-full">
                {t('findMySchemes')}
              </Button>
            </Link>
            <div className="flex gap-2">
              <Link href="/login" onClick={() => setOpen(false)} className="flex-1">
                <Button variant="outline" className="w-full">
                  {t('login')}
                </Button>
              </Link>
              <Link href="/admin" onClick={() => setOpen(false)} className="flex-1">
                <Button variant="secondary" className="w-full">
                  {t('admin')}
                </Button>
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
