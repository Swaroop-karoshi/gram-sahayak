import { setRequestLocale, getTranslations } from 'next-intl/server';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default async function HowItWorksPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations('home');

  const steps = [
    { num: 1, title: t('step1Title'), desc: t('step1Desc') },
    { num: 2, title: t('step2Title'), desc: t('step2Desc') },
    { num: 3, title: t('step3Title'), desc: t('step3Desc') },
    { num: 4, title: t('step4Title'), desc: t('step4Desc') },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 space-y-6">
      <h1 className="text-3xl font-extrabold text-forest-900">{t('howItWorksTitle')}</h1>
      <div className="grid gap-4 sm:grid-cols-2">
        {steps.map((s) => (
          <Card key={s.num}>
            <CardHeader>
              <CardTitle>
                {s.num}. {s.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-slate-700">{s.desc}</CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
