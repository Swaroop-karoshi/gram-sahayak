import { setRequestLocale } from 'next-intl/server';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default async function HelpPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isKn = locale === 'kn';

  const faqs = [
    {
      q: isKn ? 'ಗ್ರಾಮ ಸಹಾಯಕ್ ಸರ್ಕಾರಿ ಜಾಲತಾಣವೇ?' : 'Is GramSahayak an official government website?',
      a: isKn
        ? 'ಇಲ್ಲ. ಇದು ಸ್ವತಂತ್ರ ಸಾರ್ವಜನಿಕ ಸೇವಾ ವೇದಿಕೆ. ನಾವು ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್‌ಗಳಿಂದ ಮಾಹಿತಿಯನ್ನು ಸಂಗ್ರಹಿಸಿ ಸರಳವಾಗಿ ತೋರಿಸುತ್ತೇವೆ.'
        : 'No. GramSahayak is an independent platform. We organize verified information from official portals and always link you back to official government websites to apply.',
    },
    {
      q: isKn ? 'ನನ್ನ ಆಧಾರ್ ಅಥವಾ ಬ್ಯಾಂಕ್ ವಿವರಗಳನ್ನು ಇಲ್ಲಿ ನೀಡಬೇಕೇ?' : 'Do I need to upload Aadhaar or bank details?',
      a: isKn
        ? 'ಇಲ್ಲ. ನಿಮ್ಮ ಗೌಪ್ಯತೆಗಾಗಿ ನಾವು ಎಂದಿಗೂ ಆಧಾರ್ ಸಂಖ್ಯೆ, ಒಟಿಪಿ ಅಥವಾ ಬ್ಯಾಂಕ್ ಖಾತೆ ವಿವರಗಳನ್ನು ಕೇಳುವುದಿಲ್ಲ.'
        : 'Never. For your privacy and safety, GramSahayak never asks for Aadhaar numbers, OTPs, passwords, or bank account details.',
    },
    {
      q: isKn ? 'ಖಾತೆ ತೆರೆಯದೆ ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಬಹುದೇ?' : 'Can I check eligibility without creating an account?',
      a: isKn
        ? 'ಹೌದು! ನೀವು ಲಾಗಿನ್ ಆಗದೆ ಅತಿಥಿಯಾಗಿ ಎಲ್ಲಾ ಯೋಜನೆಗಳನ್ನು ಹುಡುಕಬಹುದು.'
        : 'Yes! The Smart Scheme Finder, Scheme Details, Document Checklist, and Centers Map all work without registration.',
    },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 space-y-6">
      <h1 className="text-3xl font-extrabold text-forest-900">
        {isKn ? 'ಸಹಾಯ ಮತ್ತು ಪದೇ ಪದೇ ಕೇಳಲಾಗುವ ಪ್ರಶ್ನೆಗಳು' : 'Help & Frequently Asked Questions'}
      </h1>
      <div className="space-y-4">
        {faqs.map((f, i) => (
          <Card key={i}>
            <CardHeader>
              <CardTitle className="text-lg">{f.q}</CardTitle>
            </CardHeader>
            <CardContent className="text-slate-700">{f.a}</CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
