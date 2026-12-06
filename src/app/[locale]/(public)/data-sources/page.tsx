import { setRequestLocale } from 'next-intl/server';
import { SEED_SCHEMES } from '@/data/verified-seed';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default async function DataSourcesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isKn = locale === 'kn';

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 space-y-6">
      <div>
        <h1 className="text-3xl font-extrabold text-forest-900">
          {isKn ? 'ಡೇಟಾ ಮತ್ತು ಅಧಿಕೃತ ಮೂಲಗಳು' : 'Data & Official Sources'}
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground mt-1">
          {isKn
            ? 'ಪ್ರತಿ ಯೋಜನೆಯ ಮಾಹಿತಿಯನ್ನು ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಜಾಲತಾಣಗಳಿಂದ ಪರಿಶೀಲಿಸಲಾಗಿದೆ.'
            : 'Every scheme record cites its official government source URL and last verification date.'}
        </p>
      </div>

      <div className="grid gap-4">
        {SEED_SCHEMES.map((s) => (
          <Card key={s.id}>
            <CardHeader className="pb-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <CardTitle className="text-lg">{isKn ? s.title_kn : s.title_en}</CardTitle>
                <Badge variant={s.verification_status === 'published' ? 'eligible' : 'needsInfo'}>
                  {s.verification_status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="text-sm space-y-1">
              <p>
                <strong>{isKn ? 'ಮೂಲ:' : 'Source:'}</strong>{' '}
                <a
                  href={s.source_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-forest-700 underline"
                >
                  {s.source_url} ↗
                </a>
              </p>
              <p className="text-muted-foreground">
                {isKn ? 'ಪರಿಶೀಲಿಸಿದ ದಿನಾಂಕ:' : 'Last Checked:'} {s.last_verified_at ?? 'Needs verification'}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
