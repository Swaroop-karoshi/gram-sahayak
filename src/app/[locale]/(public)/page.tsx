import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/lib/localization/routing';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ListenButton } from '@/components/common/ListenButton';
import { DisclaimerBanner } from '@/components/common/DisclaimerBanner';
import { getSchemes } from '@/services/scheme.service';
import { getCenters } from '@/services/center.service';
import { BELAGAVI_TALUKS } from '@/data/verified-seed';
import {
  Sprout,
  HeartHandshake,
  GraduationCap,
  UserCheck,
  Briefcase,
  Wheat,
  HeartPulse,
  Home as HomeIcon,
  Landmark,
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  MapPin,
  HelpCircle,
} from 'lucide-react';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('home');
  const tCat = await getTranslations('categories');

  const [schemes, centers] = await Promise.all([
    getSchemes({ includeUnverified: false }),
    getCenters(),
  ]);

  const categories = [
    { slug: 'agriculture', label: tCat('agriculture'), icon: Sprout },
    { slug: 'women', label: tCat('women'), icon: HeartHandshake },
    { slug: 'students', label: tCat('students'), icon: GraduationCap },
    { slug: 'seniors', label: tCat('seniors'), icon: UserCheck },
    { slug: 'employment', label: tCat('employment'), icon: Briefcase },
    { slug: 'food', label: tCat('food'), icon: Wheat },
    { slug: 'healthcare', label: tCat('healthcare'), icon: HeartPulse },
    { slug: 'housing', label: tCat('housing'), icon: HomeIcon },
    { slug: 'financial', label: tCat('financial'), icon: Landmark },
  ];

  const steps = [
    { num: '1', title: t('step1Title'), desc: t('step1Desc'), icon: HelpCircle },
    { num: '2', title: t('step2Title'), desc: t('step2Desc'), icon: CheckCircle2 },
    { num: '3', title: t('step3Title'), desc: t('step3Desc'), icon: FileCheck2 },
    { num: '4', title: t('step4Title'), desc: t('step4Desc'), icon: MapPin },
  ];

  const heroListenText = `${t('heroTitle')} ${t('heroSubtitle')}`;

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-forest-50 to-cream py-10 sm:py-16 border-b border-forest-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 grid gap-8 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <ListenButton text={heroListenText} />
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-forest-900 leading-tight">
              {t('heroTitle')}
            </h1>
            <p className="text-base sm:text-lg text-slate-700 leading-relaxed max-w-2xl">
              {t('heroSubtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link href="/find-schemes" className="w-full sm:w-auto">
                <Button variant="saffron" size="lg" className="w-full sm:w-auto">
                  <span>{t('ctaPrimary')}</span>
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Button>
              </Link>
              <Link href="/schemes" className="w-full sm:w-auto">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  {t('ctaSecondary')}
                </Button>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <img
              src="/illustrations/family-phone.svg"
              alt={
                locale === 'kn'
                  ? 'ಸ್ಮಾರ್ಟ್‌ಫೋನ್ ಬಳಸುತ್ತಿರುವ ಗ್ರಾಮೀಣ ಕುಟುಂಬ'
                  : 'Rural family discovering schemes on a smartphone'
              }
              width={400}
              height={300}
              className="w-full max-w-md rounded-3xl shadow-sm border border-forest-100"
            />
          </div>
        </div>
      </section>

      {/* Trust Strip (Text-only department names) */}
      <section className="bg-white border-b border-forest-100 py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-forest-800">
          <span className="font-bold">{t('trustStripLabel')}</span>
          <div className="flex flex-wrap gap-x-5 gap-y-1 text-muted-foreground font-medium">
            <span>Agriculture & Farmers Welfare</span>
            <span>•</span>
            <span>Women & Child Development</span>
            <span>•</span>
            <span>Food & Civil Supplies</span>
            <span>•</span>
            <span>Social Welfare & SSP</span>
            <span>•</span>
            <span>RDPR & Health</span>
          </div>
        </div>
      </section>

      {/* Live Verified Impact Counters */}
      <section className="py-8 bg-forest-600 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="text-center text-sm font-bold uppercase tracking-wider text-forest-200 mb-5">
            {t('impactTitle')}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            <div className="rounded-2xl bg-forest-700/70 p-5 border border-forest-500/40">
              <div className="text-3xl sm:text-4xl font-extrabold">{schemes.length}</div>
              <div className="text-sm text-forest-100 mt-1">{t('impactSchemes')}</div>
            </div>
            <div className="rounded-2xl bg-forest-700/70 p-5 border border-forest-500/40">
              <div className="text-3xl sm:text-4xl font-extrabold">{centers.length}</div>
              <div className="text-sm text-forest-100 mt-1">{t('impactCenters')}</div>
            </div>
            <div className="rounded-2xl bg-forest-700/70 p-5 border border-forest-500/40">
              <div className="text-3xl sm:text-4xl font-extrabold">{BELAGAVI_TALUKS.length}</div>
              <div className="text-sm text-forest-100 mt-1">{t('impactTaluks')}</div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-forest-900 mb-8 text-center">
            {t('howItWorksTitle')}
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <Card key={step.num} className="relative">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-saffron-500 text-white font-bold text-sm">
                        {step.num}
                      </span>
                      <Icon className="h-6 w-6 text-forest-600" aria-hidden="true" />
                    </div>
                    <CardTitle>{step.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                      {step.desc}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 bg-forest-50/70 border-y border-forest-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-forest-900 mb-8 text-center">
            {t('categoriesTitle')}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <Link
                  key={cat.slug}
                  href={`/schemes?category=${cat.slug}`}
                  className="group flex items-center gap-4 rounded-2xl border border-forest-100 bg-white p-4 sm:p-5 shadow-sm hover:border-forest-400 hover:shadow transition-all min-h-[72px]"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-forest-100 text-forest-700 group-hover:bg-forest-600 group-hover:text-white transition-colors">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <span className="text-base font-bold text-forest-900">{cat.label}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Transparency Disclaimer */}
      <section className="py-10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-forest-900">{t('trustTitle')}</h2>
          <DisclaimerBanner />
        </div>
      </section>
    </div>
  );
}
