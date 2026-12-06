import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { OfflineBanner } from '@/components/common/OfflineBanner';
import { isSupabaseConfigured } from '@/lib/env';
import { getTranslations } from 'next-intl/server';

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const showDemoBanner = !isSupabaseConfigured();
  const tApp = await getTranslations('app');

  return (
    <>
      <OfflineBanner />
      {showDemoBanner && (
        <div className="bg-forest-800 text-forest-50 text-xs sm:text-sm px-4 py-1.5 text-center font-medium no-print">
          {tApp('demoModeBanner')}
        </div>
      )}
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
