'use client';

import { useState, useEffect } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { useRouter } from '@/lib/localization/routing';
import { BELAGAVI_TALUKS } from '@/data/verified-seed';
import type { ApplicantProfile, LandUnit, RationCardType } from '@/engine';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ListenButton } from '@/components/common/ListenButton';
import {
  Sprout,
  GraduationCap,
  Briefcase,
  UserCheck,
  HeartHandshake,
  Home,
  HelpCircle,
  MapPin,
  Mic,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Users,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const DRAFT_KEY = 'gramsahayak_finder_draft_v1';

const OCCUPATIONS = [
  { id: 'farmer', en: 'Farmer', kn: 'ರೈತ', icon: Sprout },
  { id: 'agri_labourer', en: 'Agricultural Labourer', kn: 'ಕೃಷಿ ಕಾರ್ಮಿಕ', icon: Sprout },
  { id: 'homemaker', en: 'Homemaker', kn: 'ಗೃಹಿಣಿ', icon: Home },
  { id: 'student', en: 'Student', kn: 'ವಿದ್ಯಾರ್ಥಿ', icon: GraduationCap },
  { id: 'unemployed', en: 'Unemployed Youth', kn: 'ನಿರುದ್ಯೋಗಿ ಯುವಕ/ತಿ', icon: Briefcase },
  { id: 'senior_citizen', en: 'Senior Citizen', kn: 'ಹಿರಿಯ ನಾಗರಿಕ', icon: UserCheck },
  { id: 'self_employed', en: 'Self-Employed / Small Business', kn: 'ಸ್ವಯಂ ಉದ್ಯೋಗ / ಸಣ್ಣ ವ್ಯಾಪಾರ', icon: HeartHandshake },
  { id: 'other', en: 'Other', kn: 'ಇತರೆ', icon: HelpCircle },
];

export function SchemeFinderWizard() {
  const locale = useLocale() as 'en' | 'kn';
  const t = useTranslations('finder');
  const tApp = useTranslations('app');
  const router = useRouter();

  const [mode, setMode] = useState<'quick' | 'detailed'>('detailed');
  const [helperMode, setHelperMode] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [voiceNote, setVoiceNote] = useState<string | null>(null);
  const [geoStatus, setGeoStatus] = useState<string | null>(null);

  const [profile, setProfile] = useState<ApplicantProfile>({
    state: 'Karnataka',
    district: 'Belagavi',
    taluk: 'Belagavi',
    age: 35,
    gender: 'female',
    social_category: 'prefer_not_to_say',
    occupations: ['farmer'],
    annual_income: 80000,
    ration_card: 'BPL',
    owns_land: true,
    land_size: 2,
    land_unit: 'acre',
    family_size: 4,
    has_disability: false,
    is_widow: false,
    is_student: false,
  });

  // Load autosaved draft
  useEffect(() => {
    try {
      const saved = localStorage.getItem(DRAFT_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.profile) setProfile((prev) => ({ ...prev, ...parsed.profile }));
        if (typeof parsed.helperMode === 'boolean') setHelperMode(parsed.helperMode);
      }
    } catch {
      // Ignore corrupt draft
    }
  }, []);

  // Autosave draft on change
  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify({ profile, helperMode }));
    } catch {
      // Ignore storage quota errors
    }
  }, [profile, helperMode]);

  // Adaptive steps: skip Land step if neither farmer nor agri_labourer is selected
  const needsLandStep =
    (profile.occupations ?? []).includes('farmer') ||
    (profile.occupations ?? []).includes('agri_labourer');

  const steps =
    mode === 'quick'
      ? ['occupation', 'finances', 'review']
      : [
          'location',
          'personal',
          'occupation',
          'finances',
          ...(needsLandStep ? ['land'] : []),
          'family',
          'review',
        ];

  const currentStep = steps[Math.min(stepIndex, steps.length - 1)] ?? 'review';
  const progressPct = Math.round(((stepIndex + 1) / steps.length) * 100);

  const toggleOccupation = (occ: string) => {
    const current = profile.occupations ?? [];
    const next = current.includes(occ) ? current.filter((o) => o !== occ) : [...current, occ];
    setProfile({ ...profile, occupations: next });
  };

  const handleUseLocation = () => {
    if (!navigator.geolocation) {
      setGeoStatus(locale === 'kn' ? 'ಸ್ಥಳ ಸೌಲಭ್ಯ ಲಭ್ಯವಿಲ್ಲ' : 'Geolocation not supported');
      return;
    }
    navigator.geolocation.getCurrentPosition(
      () => {
        setProfile((p) => ({ ...p, state: 'Karnataka', district: 'Belagavi' }));
        setGeoStatus(
          locale === 'kn'
            ? 'ಬೆಳಗಾವಿ ಜಿಲ್ಲೆ ಗುರುತಿಸಲಾಗಿದೆ. ದಯವಿಟ್ಟು ತಾಲ್ಲೂಕು ಖಚಿತಪಡಿಸಿ.'
            : 'Belagavi district detected. Please confirm your taluk.'
        );
      },
      () => {
        setGeoStatus(
          locale === 'kn'
            ? 'ಸ್ಥಳ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ. ದಯವಿಟ್ಟು ಕೈಯಾರೆ ಆಯ್ಕೆಮಾಡಿ.'
            : 'Location permission denied. Please select manually.'
        );
      }
    );
  };

  const handleVoiceNumber = (field: 'age' | 'annual_income' | 'land_size') => {
    const SpeechRecognition =
      (window as unknown as { SpeechRecognition?: new () => unknown; webkitSpeechRecognition?: new () => unknown })
        .SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => unknown }).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setVoiceNote(tApp('speechNotSupported'));
      return;
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const recognition = new (SpeechRecognition as any)();
    recognition.lang = locale === 'kn' ? 'kn-IN' : 'en-IN';
    recognition.interimResults = false;
    recognition.onresult = (event: { results: { [k: number]: { [k: number]: { transcript: string } } } }) => {
      const transcript = event.results[0]?.[0]?.transcript || '';
      const digits = Number(transcript.replace(/[^0-9.]/g, ''));
      if (!Number.isNaN(digits) && digits > 0) {
        setProfile((p) => ({ ...p, [field]: digits }));
        setVoiceNote(
          locale === 'kn' ? `ಕೇಳಿಸಿಕೊಂಡಿದ್ದು: ${digits}` : `Heard: ${digits}`
        );
      } else {
        setVoiceNote(
          locale === 'kn' ? `ಕೇಳಿಸಿಕೊಂಡಿದ್ದು: "${transcript}" (ಸಂಖ್ಯೆ ಸ್ಪಷ್ಟವಾಗಿಲ್ಲ)` : `Heard: "${transcript}"`
        );
      }
    };
    recognition.onerror = () => {
      setVoiceNote(locale === 'kn' ? 'ಧ್ವನಿ ಗುರುತಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ' : 'Could not recognize speech');
    };
    recognition.start();
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const res = await fetch('/api/eligibility/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ profile, locale, is_helper_mode: helperMode }),
      });
      const json = await res.json();
      if (json.success && json.data) {
        localStorage.setItem(
          'gramsahayak_last_results_v1',
          JSON.stringify({
            profile,
            results: json.data,
            evaluatedAt: new Date().toISOString(),
          })
        );
        router.push('/find-schemes/results');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const subjectPronoun = helperMode
    ? locale === 'kn'
      ? 'ಅವರು'
      : 'they'
    : locale === 'kn'
      ? 'ನೀವು'
      : 'you';

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:py-10 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-forest-900">{t('title')}</h1>
          <p className="text-sm sm:text-base text-muted-foreground mt-1">{t('subtitle')}</p>
        </div>
        <ListenButton text={`${t('title')}. ${t('subtitle')}`} />
      </div>

      {/* Mode & Helper Toggles */}
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="flex rounded-xl border border-forest-200 bg-white p-1">
          <button
            type="button"
            onClick={() => {
              setMode('quick');
              setStepIndex(0);
            }}
            className={cn(
              'flex-1 rounded-lg py-2.5 px-3 text-sm font-bold min-h-[44px] transition-colors',
              mode === 'quick' ? 'bg-forest-600 text-white' : 'text-forest-800 hover:bg-forest-50'
            )}
          >
            {t('quickCheck')}
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('detailed');
              setStepIndex(0);
            }}
            className={cn(
              'flex-1 rounded-lg py-2.5 px-3 text-sm font-bold min-h-[44px] transition-colors',
              mode === 'detailed' ? 'bg-forest-600 text-white' : 'text-forest-800 hover:bg-forest-50'
            )}
          >
            {t('detailedCheck')}
          </button>
        </div>

        <button
          type="button"
          onClick={() => setHelperMode((v) => !v)}
          aria-pressed={helperMode}
          className={cn(
            'flex items-center gap-3 rounded-xl border-2 px-4 py-2.5 text-left min-h-[48px] transition-colors',
            helperMode
              ? 'border-saffron-500 bg-saffron-50 text-saffron-700'
              : 'border-forest-200 bg-white text-forest-800'
          )}
        >
          <Users className="h-5 w-5 shrink-0" aria-hidden="true" />
          <div className="text-xs sm:text-sm font-bold leading-tight">{t('helperMode')}</div>
        </button>
      </div>

      {/* Progress Bar */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs font-semibold text-forest-800">
          <span>
            {t(`steps.${currentStep}`)} ({stepIndex + 1} / {steps.length})
          </span>
          <span>{progressPct}%</span>
        </div>
        <div className="h-3 w-full rounded-full bg-forest-100 overflow-hidden">
          <div
            className="h-full bg-saffron-500 transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        <p className="text-xs text-muted-foreground">{t('autosaved')}</p>
      </div>

      {/* Step Card */}
      <Card>
        <CardHeader>
          <CardTitle>{t(`steps.${currentStep}`)}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          {currentStep === 'location' && (
            <div className="space-y-4">
              <Button type="button" variant="secondary" onClick={handleUseLocation}>
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>{t('fields.useMyLocation')}</span>
              </Button>
              {geoStatus && <p className="text-xs font-medium text-forest-700">{geoStatus}</p>}

              <div className="space-y-2">
                <Label htmlFor="district">{t('fields.district')}</Label>
                <Input id="district" value="Belagavi (ಬೆಳಗಾವಿ)" disabled />
              </div>

              <div className="space-y-2">
                <Label htmlFor="taluk">{t('fields.taluk')}</Label>
                <select
                  id="taluk"
                  value={profile.taluk || 'Belagavi'}
                  onChange={(e) => setProfile({ ...profile, taluk: e.target.value })}
                  className="flex min-h-[48px] w-full rounded-xl border-2 border-forest-200 bg-white px-4 py-2 text-base"
                >
                  {BELAGAVI_TALUKS.map((tk) => (
                    <option key={tk.en} value={tk.en}>
                      {locale === 'kn' ? `${tk.kn} (${tk.en})` : tk.en}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {currentStep === 'personal' && (
            <div className="space-y-5">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="age">
                    {t('fields.age')} ({subjectPronoun})
                  </Label>
                  <button
                    type="button"
                    onClick={() => handleVoiceNumber('age')}
                    className="inline-flex items-center gap-1 text-xs font-bold text-forest-700 hover:underline"
                  >
                    <Mic className="h-4 w-4" /> {t('voiceInput')}
                  </button>
                </div>
                <Input
                  id="age"
                  type="number"
                  min={0}
                  max={120}
                  value={profile.age ?? ''}
                  onChange={(e) =>
                    setProfile({ ...profile, age: e.target.value ? Number(e.target.value) : null })
                  }
                />
                {voiceNote && <p className="text-xs text-forest-700">{voiceNote}</p>}
              </div>

              <div className="space-y-2">
                <Label>{t('fields.gender')}</Label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(
                    [
                      { id: 'female', label: t('fields.female') },
                      { id: 'male', label: t('fields.male') },
                      { id: 'other', label: t('fields.other') },
                      { id: 'prefer_not_to_say', label: t('preferNotToSay') },
                    ] as const
                  ).map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setProfile({ ...profile, gender: g.id })}
                      className={cn(
                        'rounded-xl border-2 p-3 text-sm font-bold min-h-[48px]',
                        profile.gender === g.id
                          ? 'border-forest-600 bg-forest-50 text-forest-900'
                          : 'border-forest-100 bg-white'
                      )}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="social_cat">{t('fields.category')}</Label>
                <select
                  id="social_cat"
                  value={profile.social_category ?? 'prefer_not_to_say'}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      social_category: e.target.value as ApplicantProfile['social_category'],
                    })
                  }
                  className="flex min-h-[48px] w-full rounded-xl border-2 border-forest-200 bg-white px-4 py-2 text-base"
                >
                  <option value="prefer_not_to_say">{t('preferNotToSay')}</option>
                  <option value="general">General / ಸಾಮಾನ್ಯ</option>
                  <option value="obc">OBC / ಹಿಂದುಳಿದ ವರ್ಗ</option>
                  <option value="sc">SC / ಪರಿಶಿಷ್ಟ ಜಾತಿ</option>
                  <option value="st">ST / ಪರಿಶಿಷ್ಟ ಪಂಗಡ</option>
                  <option value="minority">Minority / ಅಲ್ಪಸಂಖ್ಯಾತ</option>
                </select>
                <p className="text-xs text-muted-foreground">{t('preferNotToSayNote')}</p>
              </div>
            </div>
          )}

          {currentStep === 'occupation' && (
            <div className="space-y-3">
              <Label>{t('fields.occupation')}</Label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {OCCUPATIONS.map((occ) => {
                  const Icon = occ.icon;
                  const selected = (profile.occupations ?? []).includes(occ.id);
                  return (
                    <button
                      key={occ.id}
                      type="button"
                      onClick={() => toggleOccupation(occ.id)}
                      aria-pressed={selected}
                      className={cn(
                        'flex items-center gap-3 rounded-xl border-2 p-3.5 text-left min-h-[56px] transition-colors',
                        selected
                          ? 'border-forest-600 bg-forest-50 text-forest-900'
                          : 'border-forest-100 bg-white hover:border-forest-300'
                      )}
                    >
                      <Icon className="h-5 w-5 shrink-0 text-forest-700" aria-hidden="true" />
                      <span className="font-bold text-sm sm:text-base">
                        {locale === 'kn' ? occ.kn : occ.en}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {currentStep === 'finances' && (
            <div className="space-y-5">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="income">{t('fields.annualIncome')}</Label>
                  <button
                    type="button"
                    onClick={() => handleVoiceNumber('annual_income')}
                    className="inline-flex items-center gap-1 text-xs font-bold text-forest-700 hover:underline"
                  >
                    <Mic className="h-4 w-4" /> {t('voiceInput')}
                  </button>
                </div>
                <Input
                  id="income"
                  type="number"
                  min={0}
                  step={5000}
                  value={profile.annual_income ?? ''}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      annual_income: e.target.value ? Number(e.target.value) : null,
                    })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label>{t('fields.rationCard')}</Label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {(['BPL', 'AAY', 'PHH', 'APL', 'none', 'unknown'] as RationCardType[]).map(
                    (rc) => (
                      <button
                        key={rc}
                        type="button"
                        onClick={() => setProfile({ ...profile, ration_card: rc })}
                        className={cn(
                          'rounded-xl border-2 p-3 text-sm font-bold min-h-[48px]',
                          profile.ration_card === rc
                            ? 'border-forest-600 bg-forest-50 text-forest-900'
                            : 'border-forest-100 bg-white'
                        )}
                      >
                        {rc === 'unknown'
                          ? locale === 'kn'
                            ? 'ತಿಳಿದಿಲ್ಲ'
                            : "Don't know"
                          : rc === 'none'
                            ? locale === 'kn'
                              ? 'ಇಲ್ಲ'
                              : 'None'
                            : rc}
                      </button>
                    )
                  )}
                </div>
              </div>
            </div>
          )}

          {currentStep === 'land' && (
            <div className="space-y-4">
              <Label>{t('fields.ownsLand')}</Label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setProfile({ ...profile, owns_land: true })}
                  className={cn(
                    'rounded-xl border-2 p-3 font-bold min-h-[48px]',
                    profile.owns_land ? 'border-forest-600 bg-forest-50' : 'border-forest-100'
                  )}
                >
                  {locale === 'kn' ? 'ಹೌದು' : 'Yes'}
                </button>
                <button
                  type="button"
                  onClick={() => setProfile({ ...profile, owns_land: false, land_size: 0 })}
                  className={cn(
                    'rounded-xl border-2 p-3 font-bold min-h-[48px]',
                    profile.owns_land === false ? 'border-forest-600 bg-forest-50' : 'border-forest-100'
                  )}
                >
                  {locale === 'kn' ? 'ಇಲ್ಲ' : 'No'}
                </button>
              </div>

              {profile.owns_land && (
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="landSize">{t('fields.landSize')}</Label>
                    <Input
                      id="landSize"
                      type="number"
                      min={0}
                      step={0.1}
                      value={profile.land_size ?? ''}
                      onChange={(e) =>
                        setProfile({
                          ...profile,
                          land_size: e.target.value ? Number(e.target.value) : null,
                        })
                      }
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="landUnit">{t('fields.landUnit')}</Label>
                    <select
                      id="landUnit"
                      value={profile.land_unit ?? 'acre'}
                      onChange={(e) =>
                        setProfile({ ...profile, land_unit: e.target.value as LandUnit })
                      }
                      className="flex min-h-[48px] w-full rounded-xl border-2 border-forest-200 bg-white px-3 py-2 text-base"
                    >
                      <option value="acre">Acres / ಎಕರೆ</option>
                      <option value="guntha">Gunthas / ಗುಂಟೆ</option>
                      <option value="hectare">Hectares / ಹೆಕ್ಟೇರ್</option>
                    </select>
                  </div>
                </div>
              )}
            </div>
          )}

          {currentStep === 'family' && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="familySize">{t('fields.familySize')}</Label>
                <Input
                  id="familySize"
                  type="number"
                  min={1}
                  max={25}
                  value={profile.family_size ?? 4}
                  onChange={(e) =>
                    setProfile({ ...profile, family_size: Number(e.target.value) || 1 })
                  }
                />
              </div>

              <label className="flex items-center gap-3 rounded-xl border border-forest-100 p-3.5 cursor-pointer min-h-[48px]">
                <input
                  type="checkbox"
                  checked={Boolean(profile.has_disability)}
                  onChange={(e) => setProfile({ ...profile, has_disability: e.target.checked })}
                  className="h-5 w-5 accent-forest-600"
                />
                <span className="text-sm sm:text-base font-medium">{t('fields.disability')}</span>
              </label>

              <label className="flex items-center gap-3 rounded-xl border border-forest-100 p-3.5 cursor-pointer min-h-[48px]">
                <input
                  type="checkbox"
                  checked={Boolean(profile.is_widow)}
                  onChange={(e) => setProfile({ ...profile, is_widow: e.target.checked })}
                  className="h-5 w-5 accent-forest-600"
                />
                <span className="text-sm sm:text-base font-medium">{t('fields.isWidow')}</span>
              </label>
            </div>
          )}

          {currentStep === 'review' && (
            <div className="space-y-3 text-sm sm:text-base">
              <div className="rounded-xl bg-forest-50 p-4 space-y-2">
                <p>
                  <strong>{t('fields.taluk')}:</strong> {profile.taluk}, Belagavi
                </p>
                <p>
                  <strong>{t('fields.age')}:</strong> {profile.age ?? t('preferNotToSay')} |{' '}
                  <strong>{t('fields.gender')}:</strong> {profile.gender}
                </p>
                <p>
                  <strong>{t('fields.occupation')}:</strong>{' '}
                  {(profile.occupations ?? []).join(', ') || '—'}
                </p>
                <p>
                  <strong>{t('fields.annualIncome')}:</strong> ₹
                  {profile.annual_income?.toLocaleString('en-IN') ?? '—'} |{' '}
                  <strong>{t('fields.rationCard')}:</strong> {profile.ration_card}
                </p>
                {needsLandStep && (
                  <p>
                    <strong>{t('fields.landSize')}:</strong> {profile.land_size ?? 0}{' '}
                    {profile.land_unit ?? 'acre'}
                  </p>
                )}
              </div>
              <p className="text-xs text-muted-foreground">
                {locale === 'kn'
                  ? 'ನಿಮ್ಮ ಮಾಹಿತಿಯನ್ನು ಸರ್ಕಾರಿ ಯೋಜನೆಗಳ ನಿಯಮಗಳಿಗೆ ಹೋಲಿಸಲು ಮಾತ್ರ ಬಳಸಲಾಗುತ್ತದೆ.'
                  : 'Your answers are used solely to evaluate official scheme rules and are never sold or shared.'}
              </p>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between gap-3 pt-4 border-t border-forest-100">
            <Button
              type="button"
              variant="outline"
              disabled={stepIndex === 0}
              onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>{tApp('back')}</span>
            </Button>

            {stepIndex < steps.length - 1 ? (
              <Button type="button" onClick={() => setStepIndex((i) => i + 1)}>
                <span>{tApp('next')}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            ) : (
              <Button
                type="button"
                variant="saffron"
                disabled={submitting}
                onClick={handleSubmit}
              >
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                <span>{submitting ? tApp('loading') : t('submit')}</span>
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
