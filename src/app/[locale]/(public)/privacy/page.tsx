import { setRequestLocale } from 'next-intl/server';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isKn = locale === 'kn';

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 space-y-6">
      <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-2 text-xs font-bold text-amber-900">
        {isKn
          ? 'ಕರಡು ನೀತಿ — ಸಾರ್ವಜನಿಕ ಬಿಡುಗಡೆಗೆ ಮುನ್ನ ಕಾನೂನು ಪರಿಶೀಲನೆ ಅಗತ್ಯವಿದೆ.'
          : 'Draft — requires legal review before public launch.'}
      </div>
      <h1 className="text-3xl font-extrabold text-forest-900">
        {isKn ? 'ಗೌಪ್ಯತಾ ನೀತಿ' : 'Privacy Policy'}
      </h1>
      <Card>
        <CardHeader>
          <CardTitle>{isKn ? 'ನಿಮ್ಮ ಡೇಟಾ ಮತ್ತು ಗೌಪ್ಯತೆ' : 'Your Data & Privacy'}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-slate-700 leading-relaxed">
          <p>
            {isKn
              ? 'ಗ್ರಾಮ ಸಹಾಯಕ್ ಕನಿಷ್ಠ ಮಾಹಿತಿಯನ್ನು ಮಾತ್ರ ಸಂಗ್ರಹಿಸುತ್ತದೆ. ಅತಿಥಿ ಬಳಕೆದಾರರ ಉತ್ತರಗಳು ನಿಮ್ಮ ಸಾಧನದಲ್ಲಿಯೇ ಉಳಿಯುತ್ತವೆ. ನಾವು ಆಧಾರ್ ಸಂಖ್ಯೆ, ಬ್ಯಾಂಕ್ ಖಾತೆ ಅಥವಾ ಒಟಿಪಿಗಳನ್ನು ಎಂದಿಗೂ ಸಂಗ್ರಹಿಸುವುದಿಲ್ಲ.'
              : 'GramSahayak collects only the minimum information required to evaluate public scheme rules. Guest finder answers remain on your device. We never collect or store Aadhaar numbers, bank accounts, or OTPs.'}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
