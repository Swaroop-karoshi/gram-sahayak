import { setRequestLocale } from 'next-intl/server';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default async function TermsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isKn = locale === 'kn';

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 space-y-6">
      <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-2 text-xs font-bold text-amber-900">
        {isKn
          ? 'ಕರಡು ನಿಯಮಗಳು — ಸಾರ್ವಜನಿಕ ಬಿಡುಗಡೆಗೆ ಮುನ್ನ ಕಾನೂನು ಪರಿಶೀಲನೆ ಅಗತ್ಯವಿದೆ.'
          : 'Draft — requires legal review before public launch.'}
      </div>
      <h1 className="text-3xl font-extrabold text-forest-900">
        {isKn ? 'ಬಳಕೆಯ ನಿಯಮಗಳು' : 'Terms of Use'}
      </h1>
      <Card>
        <CardHeader>
          <CardTitle>{isKn ? 'ಮಾಹಿತಿ ಉದ್ದೇಶಕ್ಕಾಗಿ ಮಾತ್ರ' : 'Informational Guidance Only'}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-slate-700 leading-relaxed">
          <p>
            {isKn
              ? 'ಗ್ರಾಮ ಸಹಾಯಕ್ ಸ್ವತಂತ್ರ ವೇದಿಕೆಯಾಗಿದ್ದು ಯಾವುದೇ ಸರ್ಕಾರಿ ಇಲಾಖೆಗೆ ಸೇರಿಲ್ಲ. ಇಲ್ಲಿ ತೋರಿಸುವ ಅರ್ಹತಾ ಫಲಿತಾಂಶಗಳು ಪ್ರಾಥಮಿಕ ಮಾರ್ಗದರ್ಶನ ಮಾತ್ರ. ಅಂತಿಮ ಅನುಮೋದನೆ ಸಂಬಂಧಿತ ಸರ್ಕಾರಿ ಅಧಿಕಾರಿಗಳಿಗೆ ಸೇರಿರುತ್ತದೆ.'
              : 'GramSahayak is an independent informational platform and is not affiliated with any government agency. Eligibility results are preliminary guidance; final approval rests solely with the respective government authority.'}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
