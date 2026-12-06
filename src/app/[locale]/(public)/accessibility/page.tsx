import { setRequestLocale } from 'next-intl/server';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default async function AccessibilityPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isKn = locale === 'kn';

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 space-y-6">
      <h1 className="text-3xl font-extrabold text-forest-900">
        {isKn ? 'ಪ್ರವೇಶಸಾಧ್ಯತೆ ಹೇಳಿಕೆ' : 'Accessibility Statement'}
      </h1>
      <Card>
        <CardHeader>
          <CardTitle>WCAG 2.1 AA & Low-Literacy Design</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-slate-700 leading-relaxed">
          <p>
            {isKn
              ? 'ಗ್ರಾಮ ಸಹಾಯಕ್ ಅನ್ನು ಕನಿಷ್ಠ 48px ಬಟನ್‌ಗಳು, ಸ್ಪಷ್ಟ ಕನ್ನಡ ಅಕ್ಷರಗಳು, ಕೀಬೋರ್ಡ್ ನ್ಯಾವಿಗೇಷನ್ ಮತ್ತು ಧ್ವನಿ ಓದುವ (🔊 ಕೇಳಿ) ಸೌಲಭ್ಯದೊಂದಿಗೆ ವಿನ್ಯಾಸಗೊಳಿಸಲಾಗಿದೆ.'
              : 'GramSahayak is designed to meet WCAG 2.1 AA standards with ≥48px touch targets, high-contrast colors paired with icons/text, keyboard navigation, and Web Speech API read-aloud support.'}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
