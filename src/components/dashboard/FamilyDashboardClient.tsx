'use client';

import { useEffect, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/lib/localization/routing';
import { SEED_SCHEMES } from '@/data/verified-seed';
import { evaluateHousehold, type FamilyMemberInput, type SchemeEvaluationResult } from '@/engine';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Users, Bookmark, ClipboardList, Download, Trash2, Plus } from 'lucide-react';

const FAMILY_KEY = 'gramsahayak_family_v1';
const TRACKER_KEY = 'gramsahayak_tracker_v1';

interface TrackedApplication {
  schemeSlug: string;
  status: string;
  ackNumber: string;
}

export function FamilyDashboardClient() {
  const locale = useLocale() as 'en' | 'kn';
  const t = useTranslations('dashboard');

  const [members, setMembers] = useState<FamilyMemberInput[]>([
    {
      id: 'm-self',
      display_label: locale === 'kn' ? 'ಮುಖ್ಯ ಅರ್ಜಿದಾರರು' : 'Primary Member',
      relationship: 'self',
      profile: {
        state: 'Karnataka',
        district: 'Belagavi',
        age: 42,
        gender: 'male',
        occupations: ['farmer'],
        ration_card: 'BPL',
        land_acres: 2,
      },
    },
  ]);

  const [newName, setNewName] = useState('');
  const [newAge, setNewAge] = useState('20');
  const [newRole, setNewRole] = useState('student');
  const [newGender, setNewGender] = useState<'male' | 'female'>('female');
  const [savedSlugs, setSavedSlugs] = useState<string[]>([]);
  const [tracked, setTracked] = useState<TrackedApplication[]>([]);

  useEffect(() => {
    try {
      const f = localStorage.getItem(FAMILY_KEY);
      if (f) setMembers(JSON.parse(f));
      const s = localStorage.getItem('gramsahayak_saved_schemes_v1');
      if (s) setSavedSlugs(JSON.parse(s));
      const tr = localStorage.getItem(TRACKER_KEY);
      if (tr) setTracked(JSON.parse(tr));
    } catch {
      // Ignore
    }
  }, []);

  const saveMembers = (next: FamilyMemberInput[]) => {
    setMembers(next);
    localStorage.setItem(FAMILY_KEY, JSON.stringify(next));
  };

  const addMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const next: FamilyMemberInput = {
      id: `m-${Date.now()}`,
      display_label: newName.trim(),
      relationship: 'family',
      profile: {
        state: 'Karnataka',
        district: 'Belagavi',
        age: Number(newAge) || 25,
        gender: newGender,
        occupations: [newRole],
        ration_card: 'BPL',
        annual_income: 90000,
      },
    };
    saveMembers([...members, next]);
    setNewName('');
  };

  const householdResults: SchemeEvaluationResult[] = evaluateHousehold(
    SEED_SCHEMES.filter((s) => s.verification_status === 'published'),
    members
  );
  const eligibleMatches = householdResults.filter((r) => r.status === 'potentially_eligible');

  const updateTracker = (schemeSlug: string, status: string, ackNumber = '') => {
    const existing = tracked.find((x) => x.schemeSlug === schemeSlug);
    const next = existing
      ? tracked.map((x) => (x.schemeSlug === schemeSlug ? { ...x, status, ackNumber } : x))
      : [...tracked, { schemeSlug, status, ackNumber }];
    setTracked(next);
    localStorage.setItem(TRACKER_KEY, JSON.stringify(next));
  };

  const handleExportJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      members,
      savedSlugs,
      tracked,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'gramsahayak-my-data.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDeleteLocalData = () => {
    localStorage.removeItem(FAMILY_KEY);
    localStorage.removeItem('gramsahayak_saved_schemes_v1');
    localStorage.removeItem(TRACKER_KEY);
    localStorage.removeItem('gramsahayak_finder_draft_v1');
    localStorage.removeItem('gramsahayak_last_results_v1');
    setMembers([]);
    setSavedSlugs([]);
    setTracked([]);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-forest-900">{t('title')}</h1>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={handleExportJson}>
            <Download className="h-4 w-4" />
            <span>{t('exportData')}</span>
          </Button>
          <Button variant="destructive" size="sm" onClick={handleDeleteLocalData}>
            <Trash2 className="h-4 w-4" />
            <span>{t('deleteAccount')}</span>
          </Button>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground flex items-center gap-2">
              <Users className="h-4 w-4" /> {t('family')}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-3xl font-extrabold text-forest-800">
            {members.length}
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground flex items-center gap-2">
              <ClipboardList className="h-4 w-4" /> {t('matches')}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-3xl font-extrabold text-green-700">
            {eligibleMatches.length}
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground flex items-center gap-2">
              <Bookmark className="h-4 w-4" /> {t('saved')}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-3xl font-extrabold text-saffron-600">
            {savedSlugs.length}
          </CardContent>
        </Card>
      </div>

      {/* Family Members CRUD */}
      <Card>
        <CardHeader>
          <CardTitle>{t('family')}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            {members.map((m) => (
              <div
                key={m.id}
                className="rounded-xl border border-forest-100 p-3.5 flex items-center justify-between"
              >
                <div>
                  <div className="font-bold text-forest-900">{m.display_label}</div>
                  <div className="text-xs text-muted-foreground">
                    Age: {m.profile.age ?? '—'} • {m.profile.gender} •{' '}
                    {(m.profile.occupations ?? []).join(', ')}
                  </div>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => saveMembers(members.filter((x) => x.id !== m.id))}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>

          <form onSubmit={addMember} className="grid gap-2 sm:grid-cols-5 pt-2 border-t border-forest-100">
            <Input
              placeholder={locale === 'kn' ? 'ಸದಸ್ಯರ ಹೆಸರು' : 'Member Label'}
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
            />
            <Input
              type="number"
              placeholder="Age"
              value={newAge}
              onChange={(e) => setNewAge(e.target.value)}
            />
            <select
              value={newGender}
              onChange={(e) => setNewGender(e.target.value as 'male' | 'female')}
              className="min-h-[48px] rounded-xl border-2 border-forest-200 px-3 text-sm"
            >
              <option value="female">Female</option>
              <option value="male">Male</option>
            </select>
            <select
              value={newRole}
              onChange={(e) => setNewRole(e.target.value)}
              className="min-h-[48px] rounded-xl border-2 border-forest-200 px-3 text-sm"
            >
              <option value="student">Student</option>
              <option value="farmer">Farmer</option>
              <option value="homemaker">Homemaker</option>
              <option value="unemployed">Unemployed</option>
              <option value="senior_citizen">Senior Citizen</option>
            </select>
            <Button type="submit">
              <Plus className="h-4 w-4" />
              <span>{locale === 'kn' ? 'ಸೇರಿಸಿ' : 'Add'}</span>
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Household Matches & Manual Tracker */}
      <Card>
        <CardHeader>
          <CardTitle>{t('tracker')}</CardTitle>
          <p className="text-xs font-semibold text-amber-800">{t('manualTrackerNotice')}</p>
        </CardHeader>
        <CardContent className="space-y-3">
          {eligibleMatches.map((m) => {
            const current = tracked.find((x) => x.schemeSlug === m.slug)?.status ?? 'not_started';
            return (
              <div
                key={m.schemeId}
                className="rounded-xl border border-forest-100 p-4 flex flex-wrap items-center justify-between gap-3"
              >
                <div>
                  <Link href={`/schemes/${m.slug}`} className="font-bold text-forest-900 hover:underline">
                    {locale === 'kn' ? m.title_kn : m.title_en}
                  </Link>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="eligible">Potentially Eligible</Badge>
                  </div>
                </div>

                <select
                  aria-label={`Status for ${m.title_en}`}
                  value={current}
                  onChange={(e) => updateTracker(m.slug, e.target.value)}
                  className="min-h-[44px] rounded-xl border border-forest-200 px-3 text-sm font-semibold"
                >
                  <option value="not_started">Not Started</option>
                  <option value="documents_pending">Documents Pending</option>
                  <option value="ready_to_apply">Ready to Apply</option>
                  <option value="applied">Applied</option>
                  <option value="under_review">Under Review</option>
                  <option value="approved">Approved</option>
                </select>
              </div>
            );
          })}
        </CardContent>
      </Card>
    </div>
  );
}
