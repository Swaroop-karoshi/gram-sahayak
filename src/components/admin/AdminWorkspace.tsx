'use client';

import { useState } from 'react';
import { SEED_SCHEMES, SEED_CENTERS, type SeedScheme } from '@/data/verified-seed';
import { evaluateScheme, type ApplicantProfile } from '@/engine';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ShieldCheck, AlertTriangle, Play, FileText, Upload } from 'lucide-react';

interface AuditEntry {
  id: string;
  actor: string;
  action: string;
  entity: string;
  timestamp: string;
}

export function AdminWorkspace() {
  const [tab, setTab] = useState<'overview' | 'schemes' | 'rules' | 'verification' | 'centers' | 'audit'>(
    'overview'
  );
  const [schemes, setSchemes] = useState<SeedScheme[]>(SEED_SCHEMES);
  const [auditLogs, setAuditLogs] = useState<AuditEntry[]>([
    {
      id: 'aud-1',
      actor: 'system_seed',
      action: 'VERIFIED_SEED_LOADED',
      entity: 'schemes (11 published, 1 pending_verification)',
      timestamp: '2026-12-06T09:00:00Z',
    },
  ]);

  // Live Rule Tester state
  const [testSchemeSlug, setTestSchemeSlug] = useState(SEED_SCHEMES[0]?.slug ?? 'pm-kisan');
  const [testAge, setTestAge] = useState(42);
  const [testGender, setTestGender] = useState<'male' | 'female'>('male');
  const [testOccupation, setTestOccupation] = useState('farmer');
  const [testIncome, setTestIncome] = useState(75000);
  const [testLandAcres, setTestLandAcres] = useState(2);
  const [testRationCard, setTestRationCard] = useState<'BPL' | 'AAY' | 'APL'>('BPL');

  const selectedScheme = schemes.find((s) => s.slug === testSchemeSlug) ?? schemes[0];
  const testProfile: ApplicantProfile = {
    state: 'Karnataka',
    district: 'Belagavi',
    age: testAge,
    gender: testGender,
    occupations: [testOccupation],
    annual_income: testIncome,
    land_acres: testLandAcres,
    ration_card: testRationCard,
    is_income_tax_payer: false,
    is_govt_employee: false,
    is_gst_filer: false,
  };
  const liveTestResult = selectedScheme ? evaluateScheme(selectedScheme, testProfile) : null;

  const [csvPreviewCount, setCsvPreviewCount] = useState<number | null>(null);

  const handleVerifyScheme = (id: string) => {
    setSchemes((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              verification_status: 'published',
              last_verified_at: new Date().toISOString().slice(0, 10),
            }
          : s
      )
    );
    setAuditLogs((prev) => [
      {
        id: `aud-${Date.now()}`,
        actor: 'verifier@gramsahayak.local',
        action: 'MARK_VERIFIED_AND_PUBLISHED',
        entity: `scheme:${id}`,
        timestamp: new Date().toISOString(),
      },
      ...prev,
    ]);
  };

  const pendingVerification = schemes.filter(
    (s) => s.verification_status !== 'published' && s.verification_status !== 'verified'
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-forest-900">
            GramSahayak Admin Panel
          </h1>
          <p className="text-sm text-muted-foreground">
            Role-protected verification workflow, live rule tester, and immutable audit logs.
          </p>
        </div>
        <Badge variant="default">Role: verifier / super_admin (Dev Preview)</Badge>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-forest-100 pb-3">
        {(
          [
            { id: 'overview', label: 'Overview' },
            { id: 'schemes', label: `Schemes (${schemes.length})` },
            { id: 'rules', label: 'Rule Tester' },
            { id: 'verification', label: `Verification Queue (${pendingVerification.length})` },
            { id: 'centers', label: `Centers (${SEED_CENTERS.length})` },
            { id: 'audit', label: `Audit Logs (${auditLogs.length})` },
          ] as const
        ).map((t) => (
          <Button
            key={t.id}
            size="sm"
            variant={tab === t.id ? 'default' : 'outline'}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </Button>
        ))}
      </div>

      {tab === 'overview' && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-muted-foreground">Published Schemes</CardTitle>
            </CardHeader>
            <CardContent className="text-3xl font-extrabold text-forest-800">
              {schemes.filter((s) => s.verification_status === 'published').length}
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-muted-foreground">Needs Verification</CardTitle>
            </CardHeader>
            <CardContent className="text-3xl font-extrabold text-amber-700">
              {pendingVerification.length}
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-muted-foreground">Verified Centers</CardTitle>
            </CardHeader>
            <CardContent className="text-3xl font-extrabold text-forest-800">
              {SEED_CENTERS.length}
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-muted-foreground">Audit Events</CardTitle>
            </CardHeader>
            <CardContent className="text-3xl font-extrabold text-forest-800">
              {auditLogs.length}
            </CardContent>
          </Card>
        </div>
      )}

      {tab === 'schemes' && (
        <div className="grid gap-3">
          {schemes.map((s) => (
            <Card key={s.id}>
              <CardContent className="p-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="font-bold text-forest-900">
                    {s.title_en} / {s.title_kn}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {s.department_en} • Source: {s.source_url} • Last verified:{' '}
                    {s.last_verified_at ?? 'Pending'}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={s.verification_status === 'published' ? 'eligible' : 'needsInfo'}>
                    {s.verification_status}
                  </Badge>
                  <Badge variant="outline">KN: {s.kn_review_status}</Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {tab === 'rules' && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Play className="h-5 w-5 text-saffron-500" /> Live Deterministic Rule Tester
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <Label>Scheme</Label>
                <select
                  value={testSchemeSlug}
                  onChange={(e) => setTestSchemeSlug(e.target.value)}
                  className="mt-1 flex min-h-[44px] w-full rounded-xl border border-forest-200 px-3 text-sm"
                >
                  {schemes.map((s) => (
                    <option key={s.slug} value={s.slug}>
                      {s.title_en}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <Label>Occupation</Label>
                <select
                  value={testOccupation}
                  onChange={(e) => setTestOccupation(e.target.value)}
                  className="mt-1 flex min-h-[44px] w-full rounded-xl border border-forest-200 px-3 text-sm"
                >
                  <option value="farmer">Farmer</option>
                  <option value="student">Student</option>
                  <option value="unemployed">Unemployed</option>
                  <option value="homemaker">Homemaker</option>
                </select>
              </div>
              <div>
                <Label>Ration Card</Label>
                <select
                  value={testRationCard}
                  onChange={(e) => setTestRationCard(e.target.value as 'BPL' | 'AAY' | 'APL')}
                  className="mt-1 flex min-h-[44px] w-full rounded-xl border border-forest-200 px-3 text-sm"
                >
                  <option value="BPL">BPL</option>
                  <option value="AAY">AAY</option>
                  <option value="APL">APL</option>
                </select>
              </div>
              <div>
                <Label>Age</Label>
                <Input
                  type="number"
                  value={testAge}
                  onChange={(e) => setTestAge(Number(e.target.value))}
                />
              </div>
              <div>
                <Label>Gender</Label>
                <select
                  value={testGender}
                  onChange={(e) => setTestGender(e.target.value as 'male' | 'female')}
                  className="mt-1 flex min-h-[44px] w-full rounded-xl border border-forest-200 px-3 text-sm"
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>
              <div>
                <Label>Annual Income (₹)</Label>
                <Input
                  type="number"
                  value={testIncome}
                  onChange={(e) => setTestIncome(Number(e.target.value))}
                />
              </div>
              <div>
                <Label>Land (Acres)</Label>
                <Input
                  type="number"
                  value={testLandAcres}
                  onChange={(e) => setTestLandAcres(Number(e.target.value))}
                />
              </div>
            </div>

            {liveTestResult && (
              <div className="rounded-xl bg-forest-50 border border-forest-200 p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold">Engine Decision:</span>
                  <Badge
                    variant={
                      liveTestResult.status === 'potentially_eligible'
                        ? 'eligible'
                        : liveTestResult.status === 'needs_more_info'
                          ? 'needsInfo'
                          : 'notEligible'
                    }
                  >
                    {liveTestResult.status}
                  </Badge>
                </div>
                <ul className="text-sm space-y-1">
                  {liveTestResult.conditions.map((c) => (
                    <li key={c.ruleId}>
                      [{c.state}] {c.explanation_en}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {tab === 'verification' && (
        <div className="space-y-4">
          {pendingVerification.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center text-muted-foreground">
                All schemes are currently verified and published.
              </CardContent>
            </Card>
          ) : (
            pendingVerification.map((s) => (
              <Card key={s.id}>
                <CardContent className="p-5 flex flex-wrap items-center justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 font-bold text-amber-900">
                      <AlertTriangle className="h-4 w-4" /> {s.title_en}
                    </div>
                    <p className="text-xs text-muted-foreground">Source: {s.source_url}</p>
                  </div>
                  <Button onClick={() => handleVerifyScheme(s.id)}>
                    <ShieldCheck className="h-4 w-4" /> Mark Verified & Publish
                  </Button>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      )}

      {tab === 'centers' && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="h-5 w-5" /> CSV Center Import & Directory
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Upload a verified CSV (`name_en,name_kn,center_type,taluk,latitude,longitude,source_url`)
              to preview and queue new Grama One / CSC centers.
            </p>
            <Input
              type="file"
              accept=".csv"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                const text = await file.text();
                const rows = text.trim().split('\n').slice(1);
                setCsvPreviewCount(rows.length);
              }}
            />
            {csvPreviewCount !== null && (
              <p className="text-sm font-semibold text-forest-800">
                Previewed {csvPreviewCount} rows ready for verification queue.
              </p>
            )}
          </CardContent>
        </Card>
      )}

      {tab === 'audit' && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" /> Immutable Audit Logs (Insert-Only)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {auditLogs.map((a) => (
              <div
                key={a.id}
                className="rounded-xl border border-forest-100 p-3 text-xs sm:text-sm flex flex-wrap justify-between gap-2"
              >
                <span>
                  <strong>{a.action}</strong> on <code>{a.entity}</code> by {a.actor}
                </span>
                <span className="text-muted-foreground">{a.timestamp}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
