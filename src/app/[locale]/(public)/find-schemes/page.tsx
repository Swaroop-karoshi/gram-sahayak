import { setRequestLocale } from 'next-intl/server';
import { SchemeFinderWizard } from '@/components/finder/SchemeFinderWizard';

export default async function FindSchemesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <SchemeFinderWizard />;
}
