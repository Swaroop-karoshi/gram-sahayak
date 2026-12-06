import { setRequestLocale } from 'next-intl/server';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DisclaimerBanner } from '@/components/common/DisclaimerBanner';

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isKn = locale === 'kn';

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 space-y-6">
      <h1 className="text-3xl font-extrabold text-forest-900">
        {isKn ? 'ಗ್ರಾಮ ಸಹಾಯಕ್ ಬಗ್ಗೆ' : 'About GramSahayak'}
      </h1>
      <Card>
        <CardHeader>
          <CardTitle>
            {isKn
              ? 'ಬೆಳಗಾವಿ ಮತ್ತು ಕರ್ನಾಟಕದ ಗ್ರಾಮೀಣ ಕುಟುಂಬಗಳಿಗಾಗಿ ನಿರ್ಮಿಸಲಾಗಿದೆ'
              : 'Built for Rural Families in Belagavi & Karnataka'}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-base leading-relaxed text-slate-700">
          <p>
            {isKn
              ? 'ಗ್ರಾಮ ಸಹಾಯಕ್ ಒಂದು ಉಚಿತ, ಕನ್ನಡ-ಮೊದಲ ಸಾರ್ವಜನಿಕ ಸೇವಾ ವೇದಿಕೆಯಾಗಿದೆ. ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ಅರ್ಹತಾ ನಿಯಮಗಳನ್ನು ಸರಳ ಕನ್ನಡದಲ್ಲಿ ತಿಳಿಸಿ, ಬೇಕಾದ ದಾಖಲೆಗಳ ಪಟ್ಟಿ ಮತ್ತು ಹತ್ತಿರದ ಗ್ರಾಮ ಒನ್ / ಸಿಎಸ್‌ಸಿ ಕೇಂದ್ರಗಳ ಮಾಹಿತಿ ನೀಡುವುದು ನಮ್ಮ ಉದ್ದೇಶವಾಗಿದೆ.'
              : 'GramSahayak is a free, Kannada-first public-service platform helping rural families and local helpers in Belagavi district discover government schemes they may qualify for, prepare documents, and locate verified application centers.'}
          </p>
        </CardContent>
      </Card>
      <DisclaimerBanner />
    </div>
  );
}
