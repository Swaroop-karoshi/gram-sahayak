import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { Link } from '@/lib/localization/routing';
import { getSchemeBySlug } from '@/services/scheme.service';
import { SEED_DOCUMENTS } from '@/data/verified-seed';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ListenButton } from '@/components/common/ListenButton';
import { DisclaimerBanner } from '@/components/common/DisclaimerBanner';
import { FeedbackWidget } from '@/components/common/FeedbackWidget';
import {
  ShieldCheck,
  AlertTriangle,
  ExternalLink,
  FileText,
  MapPin,
  MessageSquare,
  CheckCircle2,
} from 'lucide-react';

export default async function SchemeDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const scheme = await getSchemeBySlug(slug);
  if (!scheme) {
    notFound();
  }

  const t = await getTranslations('schemes');
  const tApp = await getTranslations('app');
  const isKn = locale === 'kn';

  const title = isKn ? scheme.title_kn : scheme.title_en;
  const altTitle = isKn ? scheme.title_en : scheme.title_kn;
  const desc = isKn ? scheme.detailed_description_kn : scheme.detailed_description_en;
  const benefit = isKn ? scheme.benefit_summary_kn : scheme.benefit_summary_en;
  const steps = isKn ? scheme.how_to_apply_kn : scheme.how_to_apply_en;
  const offline = isKn ? scheme.offline_instructions_kn : scheme.offline_instructions_en;
  const isVerified =
    scheme.verification_status === 'published' || scheme.verification_status === 'verified';

  const whatsappText = encodeURIComponent(
    `${title} — ${benefit}. Check eligibility & documents on GramSahayak.`
  );

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 space-y-6">
      {!isVerified && (
        <div className="rounded-2xl border-2 border-amber-300 bg-amber-50 p-4 flex items-start gap-3 text-amber-950">
          <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-sm font-semibold">{t('unverifiedNotice')}</p>
        </div>
      )}

      {/* Header Card */}
      <Card>
        <CardHeader className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Badge variant={isVerified ? 'eligible' : 'needsInfo'}>
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>{isVerified ? tApp('verified') : tApp('needsVerification')}</span>
            </Badge>
            <ListenButton text={`${title}. ${benefit}. ${desc}`} />
          </div>
          <CardTitle className="text-2xl sm:text-3xl">{title}</CardTitle>
          <p className="text-sm font-medium text-muted-foreground">{altTitle}</p>
          <p className="text-xs sm:text-sm text-forest-800 font-semibold">
            {isKn ? scheme.department_kn : scheme.department_en}
          </p>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="rounded-2xl bg-forest-50 border border-forest-200 p-4">
            <div className="text-xs font-bold uppercase tracking-wider text-forest-700">
              {t('benefits')}
            </div>
            <div className="text-lg font-extrabold text-forest-900 mt-1">{benefit}</div>
          </div>

          <p className="text-base leading-relaxed text-slate-800">{desc}</p>

          <div className="flex flex-wrap gap-2.5 pt-2">
            <Link href="/find-schemes">
              <Button variant="saffron">{t('checkMyEligibility')}</Button>
            </Link>
            <Link href={`/dashboard/documents?schemes=${scheme.slug}`}>
              <Button variant="secondary">
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>{t('documents')}</span>
              </Button>
            </Link>
            <Link href="/centers">
              <Button variant="outline">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>{isKn ? 'ಅರ್ಜಿ ಕೇಂದ್ರ ಹುಡುಕಿ' : 'Find Center'}</span>
              </Button>
            </Link>
            <Link href={`/assistant?scheme=${scheme.slug}`}>
              <Button variant="outline">
                <MessageSquare className="h-4 w-4" aria-hidden="true" />
                <span>{t('askAssistant')}</span>
              </Button>
            </Link>
            {scheme.official_url && (
              <a href={scheme.official_url} target="_blank" rel="noopener noreferrer">
                <Button variant="default">
                  <span>{t('officialPortal')}</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </Button>
              </a>
            )}
            <a
              href={`https://wa.me/?text=${whatsappText}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="ghost">{tApp('share')} (WhatsApp)</Button>
            </a>
          </div>
        </CardContent>
      </Card>

      {/* Eligibility & Exclusions */}
      <Card>
        <CardHeader>
          <CardTitle>{t('eligibility')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <ul className="space-y-2">
            {scheme.rules.map((r) => (
              <li key={r.id} className="flex items-start gap-2.5 text-sm sm:text-base">
                <CheckCircle2
                  className={`h-5 w-5 shrink-0 mt-0.5 ${
                    r.rule_type === 'exclusion' ? 'text-amber-600' : 'text-forest-600'
                  }`}
                  aria-hidden="true"
                />
                <span>
                  {r.rule_type === 'exclusion' && (
                    <strong className="text-amber-800 mr-1">
                      [{isKn ? 'ಹೊರತುಪಡಿಸುವಿಕೆ' : 'Exclusion'}]
                    </strong>
                  )}
                  {isKn ? r.explanation_kn : r.explanation_en}
                </span>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      {/* Required Documents */}
      <Card>
        <CardHeader>
          <CardTitle>{t('documents')}</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="grid gap-3 sm:grid-cols-2">
            {scheme.documents.map((docCode) => {
              const doc = SEED_DOCUMENTS[docCode];
              if (!doc) return null;
              return (
                <li
                  key={docCode}
                  className="rounded-xl border border-forest-100 bg-forest-50/40 p-3.5 space-y-1"
                >
                  <div className="font-bold text-forest-900">
                    {isKn ? doc.name_kn : doc.name_en}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {isKn ? doc.where_to_obtain_kn : doc.where_to_obtain_en}
                  </p>
                </li>
              );
            })}
          </ul>
        </CardContent>
      </Card>

      {/* How to Apply */}
      <Card>
        <CardHeader>
          <CardTitle>{t('howToApply')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <ol className="list-decimal pl-5 space-y-2 text-sm sm:text-base">
            {steps.map((step, i) => (
              <li key={i} className="leading-relaxed">
                {step}
              </li>
            ))}
          </ol>
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-3.5 text-sm">
            <strong>{isKn ? 'ಆಫ್‌ಲೈನ್ ಸಹಾಯ:' : 'Offline Assistance:'}</strong> {offline}
          </div>
        </CardContent>
      </Card>

      {/* Sources & Verification */}
      <Card>
        <CardHeader>
          <CardTitle>{t('sources')}</CardTitle>
        </CardHeader>
        <CardContent className="text-sm space-y-2">
          <p>
            <strong>{scheme.source_name}:</strong>{' '}
            <a
              href={scheme.source_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-forest-700 underline"
            >
              {scheme.source_url} ↗
            </a>
          </p>
          <p className="text-muted-foreground">
            {tApp('lastVerified')}: {scheme.last_verified_at ?? tApp('needsVerification')}
          </p>
        </CardContent>
      </Card>

      <DisclaimerBanner />
      <FeedbackWidget contextType="scheme" contextId={scheme.slug} />
    </div>
  );
}
