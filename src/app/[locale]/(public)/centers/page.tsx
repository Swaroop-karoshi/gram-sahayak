import { setRequestLocale } from 'next-intl/server';
import { getCenters } from '@/services/center.service';
import { CentersExplorer } from '@/components/maps/CentersExplorer';

export default async function CentersPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const centers = await getCenters();

  return <CentersExplorer centers={centers} />;
}
