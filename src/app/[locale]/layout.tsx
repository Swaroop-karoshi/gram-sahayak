import type { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing, type AppLocale } from '@/lib/localization/routing';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isKn = locale === 'kn';
  return {
    title: isKn
      ? 'ಗ್ರಾಮ ಸಹಾಯಕ್ — ನಿಮ್ಮ ಕುಟುಂಬಕ್ಕೆ ಅರ್ಹ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು'
      : 'GramSahayak — Government Schemes for Your Family',
    description: isKn
      ? 'ಪ್ರತಿ ಅರ್ಹ ಕುಟುಂಬಕ್ಕೂ ತನ್ನ ಸೌಲಭ್ಯಗಳನ್ನು ತಿಳಿಯುವ ಹಕ್ಕಿದೆ. ಬೆಳಗಾವಿ ಮತ್ತು ಕರ್ನಾಟಕದ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು, ದಾಖಲೆ ಪಟ್ಟಿ ಮತ್ತು ಅರ್ಜಿ ಕೇಂದ್ರಗಳು.'
      : 'Every eligible family deserves to know its benefits. Discover Karnataka & Central schemes, document checklists, and nearby centers in Belagavi.',
    alternates: {
      languages: {
        en: '/en',
        kn: '/kn',
      },
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as AppLocale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <head>
        <link rel="manifest" href="/manifest.webmanifest" />
        <meta name="theme-color" content="#1B4332" />
      </head>
      <body className="font-sans bg-cream text-foreground min-h-screen flex flex-col">
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
