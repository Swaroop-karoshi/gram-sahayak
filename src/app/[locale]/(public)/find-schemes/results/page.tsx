'use client';

import { useEffect, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/lib/localization/routing';
import type { SchemeEvaluationResult } from '@/engine';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ListenButton } from '@/components/common/ListenButton';
import { DisclaimerBanner } from '@/components/common/DisclaimerBanner';
import { FeedbackWidget } from '@/components/common/FeedbackWidget';
import {
  CheckCircle2,
  HelpCircle,
  XCircle,
  ShieldAlert,
  FileText,
  ExternalLink,
  Bookmark,
  MapPin,
} from 'lucide-react';

export default function ResultsPage() {
  const locale = useLocale() as 'en' | 'kn';
  const t = useTranslations('results');
  const [results, setResults] = useState<SchemeEvaluationResult[] | null>(null);
  const [savedSlugs, setSavedSlugs] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('gramsahayak_last_results_v1');
      if (raw) {
        const parsed = JSON.parse(raw);
        setResults(parsed.results ?? []);
      } else {
        setResults([]);
      }
      const savedRaw = localStorage.getItem('gramsahayak_saved_schemes_v1');
      if (savedRaw) setSavedSlugs(JSON.parse(savedRaw));
    } catch {
      setResults([]);
    }
  }, []);

  const toggleSave = (slug: string) => {
    const next = savedSlugs.includes(slug)
      ? savedSlugs.filter((s) => s !== slug)
      : [...savedSlugs, slug];
    setSavedSlugs(next);
    localStorage.setItem('gramsahayak_saved_schemes_v1', JSON.stringify(next));
  };

  if (results === null) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-10 space-y-4">
        <div className="h-10 w-64 animate-pulse rounded-xl bg-forest-100" />
        <div className="h-40 animate-pulse rounded-2xl bg-forest-100" />
      </div>
    );
  }

  const eligible = results.filter((r) => r.status === 'potentially_eligible');
  const needsInfo = results.filter((r) => r.status === 'needs_more_info');
  const notEligible = results.filter((r) => r.status === 'not_currently_eligible');

  const eligibleSlugsParam = eligible.map((e) => e.slug).join(',');

  const renderCard = (item: SchemeEvaluationResult) => {
    const title = locale === 'kn' ? item.title_kn : item.title_en;
    const benefit = locale === 'kn' ? item.benefit_summary_kn : item.benefit_summary_en;
    const verifyList = locale === 'kn' ? item.verification_required_kn : item.verification_required_en;
    const isSaved = savedSlugs.includes(item.slug);

    const statusBadge =
      item.status === 'potentially_eligible' ? (
        <Badge variant="eligible">
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          <span>{t('potentiallyEligible')}</span>
        </Badge>
      ) : item.status === 'needs_more_info' ? (
        <Badge variant="needsInfo">
          <HelpCircle className="h-4 w-4" aria-hidden="true" />
          <span>{t('needsMoreInfo')}</span>
        </Badge>
      ) : (
        <Badge variant="notEligible">
          <XCircle className="h-4 w-4" aria-hidden="true" />
          <span>{t('notEligible')}</span>
        </Badge>
      );

    return (
      <Card key={item.schemeId} className="overflow-hidden">
        <CardHeader className="pb-3">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1">
              <CardTitle>{title}</CardTitle>
              <p className="text-sm font-semibold text-forest-700">{benefit}</p>
            </div>
            {statusBadge}
          </div>
          <p className="text-xs text-muted-foreground pt-1">
            {t('matchIndicator')}: <strong>{item.match_indicator_pct}%</strong> ({item.satisfied_count}/{item.total_mandatory_count})
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Condition Checklist */}
          {item.conditions.length > 0 && (
            <div className="space-y-1.5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                {t('whyMatched')}
              </h4>
              <ul className="space-y-1 text-sm">
                {item.conditions.map((c) => (
                  <li key={c.ruleId} className="flex items-start gap-2">
                    <span aria-hidden="true">
                      {c.state === 'satisfied'
                        ? '✔'
                        : c.state === 'unknown'
                          ? '❓'
                          : c.state === 'needs_verification'
                            ? '🔎'
                            : '✖'}
                    </span>
                    <span>{locale === 'kn' ? c.explanation_kn : c.explanation_en}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Verification still required */}
          {verifyList.length > 0 && (
            <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs sm:text-sm text-amber-950 space-y-1">
              <div className="font-bold flex items-center gap-1.5">
                <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t('whatToVerify')}</span>
              </div>
              <ul className="list-disc pl-5 space-y-0.5">
                {verifyList.map((v, i) => (
                  <li key={i}>{v}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-wrap gap-2 pt-2">
            <Link href={`/schemes/${item.slug}`}>
              <Button size="sm">{t('viewDetails')}</Button>
            </Link>
            <Link href={`/dashboard/documents?schemes=${item.slug}`}>
              <Button size="sm" variant="secondary">
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>{t('viewDocuments')}</span>
              </Button>
            </Link>
            <Button size="sm" variant="outline" onClick={() => toggleSave(item.slug)}>
              <Bookmark className="h-4 w-4" aria-hidden="true" />
              <span>{isSaved ? t('saved') : t('saveScheme')}</span>
            </Button>
            <Link href="/centers">
              <Button size="sm" variant="ghost">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>{t('whereToApply')}</span>
              </Button>
            </Link>
            {item.official_url && (
              <a href={item.official_url} target="_blank" rel="noopener noreferrer">
                <Button size="sm" variant="ghost">
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>Portal</span>
                </Button>
              </a>
            )}
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-forest-900">{t('title')}</h1>
          <p className="text-sm sm:text-base text-muted-foreground mt-1">{t('subtitle')}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <ListenButton
            text={`${t('title')}. ${eligible.length} ${t('potentiallyEligible')}. ${needsInfo.length} ${t('needsMoreInfo')}.`}
          />
          {eligible.length > 0 && (
            <Link href={`/dashboard/documents?schemes=${eligibleSlugsParam}`}>
              <Button variant="saffron" size="sm">
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>
                  {locale === 'kn' ? 'ಎಲ್ಲಾ ದಾಖಲೆಗಳ ಪಟ್ಟಿ ನೋಡಿ' : 'Combined Document Checklist'}
                </span>
              </Button>
            </Link>
          )}
        </div>
      </div>

      <DisclaimerBanner />

      {results.length === 0 ? (
        <Card>
          <CardContent className="py-10 text-center space-y-4">
            <p className="text-base text-muted-foreground">{t('noMatches')}</p>
            <Link href="/find-schemes">
              <Button variant="saffron">
                {locale === 'kn' ? 'ಮತ್ತೆ ಹುಡುಕಿ' : 'Start Scheme Finder'}
              </Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-8">
          {eligible.length > 0 && (
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-green-800 flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5" /> {t('potentiallyEligible')} ({eligible.length})
              </h2>
              <div className="grid gap-4">{eligible.map(renderCard)}</div>
            </section>
          )}

          {needsInfo.length > 0 && (
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-amber-900 flex items-center gap-2">
                <HelpCircle className="h-5 w-5" /> {t('needsMoreInfo')} ({needsInfo.length})
              </h2>
              <div className="grid gap-4">{needsInfo.map(renderCard)}</div>
            </section>
          )}

          {notEligible.length > 0 && (
            <section className="space-y-4">
              <h2 className="text-xl font-bold text-slate-700 flex items-center gap-2">
                <XCircle className="h-5 w-5" /> {t('notEligible')} ({notEligible.length})
              </h2>
              <div className="grid gap-4">{notEligible.map(renderCard)}</div>
            </section>
          )}
        </div>
      )}

      <FeedbackWidget contextType="results" />
    </div>
  );
}
