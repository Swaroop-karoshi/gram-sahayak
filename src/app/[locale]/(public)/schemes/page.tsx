import { setRequestLocale } from 'next-intl/server';
import { getSchemes } from '@/services/scheme.service';
import { SchemeBrowseClient } from '@/components/schemes/SchemeBrowseClient';

export default async function SchemesPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ category?: string }>;
}) {
  const { locale } = await params;
  const { category } = await searchParams;
  setRequestLocale(locale);

  const schemes = await getSchemes({ includeUnverified: false });

  return <SchemeBrowseClient schemes={schemes} initialCategory={category || 'all'} />;
}
