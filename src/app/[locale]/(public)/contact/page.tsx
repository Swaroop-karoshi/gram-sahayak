import { setRequestLocale } from 'next-intl/server';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isKn = locale === 'kn';

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 space-y-6">
      <h1 className="text-3xl font-extrabold text-forest-900">
        {isKn ? 'ಸಂಪರ್ಕಿಸಿ' : 'Contact Us'}
      </h1>
      <Card>
        <CardHeader>
          <CardTitle>{isKn ? 'ಪ್ರತಿಕ್ರಿಯೆ ಮತ್ತು ತಪ್ಪು ಸರಿಪಡಿಸುವಿಕೆ' : 'Feedback & Corrections'}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-slate-700">
          <p>
            {isKn
              ? 'ಯಾವುದೇ ಯೋಜನೆ ಅಥವಾ ಅರ್ಜಿ ಕೇಂದ್ರದ ಮಾಹಿತಿಯಲ್ಲಿ ತಪ್ಪು ಕಂಡುಬಂದರೆ, ಅರ್ಜಿ ಕೇಂದ್ರಗಳ ಪುಟದಲ್ಲಿ "ತಪ್ಪು ವರದಿ ಮಾಡಿ" ಬಟನ್ ಬಳಸಿ ಅಥವಾ ನಮ್ಮ ತಂಡಕ್ಕೆ ತಿಳಿಸಿ.'
              : 'If you spot outdated scheme details or an incorrect application center, please use the "Suggest Center / Report Info" form on the Application Centers page.'}
          </p>
          <p className="text-sm text-muted-foreground">
            Belagavi, Karnataka — Make for Belagavi Civic Tech Initiative
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
