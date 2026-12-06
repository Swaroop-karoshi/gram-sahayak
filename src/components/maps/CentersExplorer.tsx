'use client';

import { useState, useMemo } from 'react';
import dynamic from 'next/dynamic';
import { useLocale, useTranslations } from 'next-intl';
import { BELAGAVI_TALUKS, type SeedCenter } from '@/data/verified-seed';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { MapPin, List, Map as MapIcon, Navigation, Flag } from 'lucide-react';

const LeafletMap = dynamic(
  () => import('./LeafletMap').then((mod) => mod.LeafletMap),
  {
    ssr: false,
    loading: () => (
      <div className="h-[380px] w-full animate-pulse rounded-2xl bg-forest-100 flex items-center justify-center text-sm text-forest-800">
        Loading OpenStreetMap...
      </div>
    ),
  }
);

function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const toRad = (v: number) => (v * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function CentersExplorer({ centers }: { centers: SeedCenter[] }) {
  const locale = useLocale() as 'en' | 'kn';
  const t = useTranslations('centers');

  const [view, setView] = useState<'list' | 'map'>('list');
  const [taluk, setTaluk] = useState('all');
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [geoMsg, setGeoMsg] = useState<string | null>(null);
  const [showReport, setShowReport] = useState(false);
  const [reportName, setReportName] = useState('');
  const [reportTaluk, setReportTaluk] = useState('Belagavi');
  const [reportDetails, setReportDetails] = useState('');
  const [reportSent, setReportSent] = useState(false);

  const handleNearMe = () => {
    setGeoMsg(null);
    if (!navigator.geolocation) {
      setGeoMsg(t('locationDenied'));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
      },
      () => {
        setGeoMsg(t('locationDenied'));
      }
    );
  };

  const filtered = useMemo(() => {
    const list = centers.filter((c) => taluk === 'all' || c.taluk === taluk);
    if (!userCoords) return list;
    return [...list].sort(
      (a, b) =>
        haversineKm(userCoords.lat, userCoords.lng, a.latitude, a.longitude) -
        haversineKm(userCoords.lat, userCoords.lng, b.latitude, b.longitude)
    );
  }, [centers, taluk, userCoords]);

  const submitReport = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch('/api/centers/report', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        report_type: 'new_center',
        name: reportName,
        taluk: reportTaluk,
        details: reportDetails,
      }),
    });
    if (res.ok) {
      setReportSent(true);
      setReportName('');
      setReportDetails('');
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-forest-900">{t('title')}</h1>
          <p className="text-sm sm:text-base text-muted-foreground mt-1">{t('subtitle')}</p>
        </div>

        <div className="flex gap-2">
          <Button
            size="sm"
            variant={view === 'list' ? 'default' : 'outline'}
            onClick={() => setView('list')}
          >
            <List className="h-4 w-4" />
            <span>{t('listView')}</span>
          </Button>
          <Button
            size="sm"
            variant={view === 'map' ? 'default' : 'outline'}
            onClick={() => setView('map')}
          >
            <MapIcon className="h-4 w-4" />
            <span>{t('mapView')}</span>
          </Button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <select
          aria-label={t('filterTaluk')}
          value={taluk}
          onChange={(e) => setTaluk(e.target.value)}
          className="min-h-[48px] rounded-xl border-2 border-forest-200 bg-white px-4 text-sm font-semibold"
        >
          <option value="all">{locale === 'kn' ? 'ಎಲ್ಲಾ ತಾಲ್ಲೂಕುಗಳು' : 'All Belagavi Taluks'}</option>
          {BELAGAVI_TALUKS.map((tk) => (
            <option key={tk.en} value={tk.en}>
              {locale === 'kn' ? `${tk.kn} (${tk.en})` : tk.en}
            </option>
          ))}
        </select>

        <Button type="button" variant="secondary" onClick={handleNearMe}>
          <Navigation className="h-4 w-4" />
          <span>{t('nearMe')}</span>
        </Button>

        <Button type="button" variant="outline" onClick={() => setShowReport((v) => !v)}>
          <Flag className="h-4 w-4" />
          <span>{t('reportIssue')}</span>
        </Button>
      </div>

      {geoMsg && (
        <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-sm text-amber-900">
          {geoMsg}
        </div>
      )}

      {showReport && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">{t('reportIssue')}</CardTitle>
          </CardHeader>
          <CardContent>
            {reportSent ? (
              <p className="text-sm font-semibold text-green-800">
                {locale === 'kn'
                  ? 'ಧನ್ಯವಾದಗಳು! ನಿಮ್ಮ ವರದಿಯನ್ನು ಪರಿಶೀಲನೆಗೆ ಕಳುಹಿಸಲಾಗಿದೆ.'
                  : 'Thank you! Your submission has been queued for admin verification.'}
              </p>
            ) : (
              <form onSubmit={submitReport} className="space-y-3">
                <Input
                  required
                  placeholder={locale === 'kn' ? 'ಕೇಂದ್ರದ ಹೆಸರು' : 'Center Name'}
                  value={reportName}
                  onChange={(e) => setReportName(e.target.value)}
                />
                <Input
                  required
                  placeholder={locale === 'kn' ? 'ತಾಲ್ಲೂಕು' : 'Taluk'}
                  value={reportTaluk}
                  onChange={(e) => setReportTaluk(e.target.value)}
                />
                <Input
                  required
                  placeholder={locale === 'kn' ? 'ವಿಳಾಸ / ವಿವರಗಳು' : 'Address / Details'}
                  value={reportDetails}
                  onChange={(e) => setReportDetails(e.target.value)}
                />
                <Button type="submit">{locale === 'kn' ? 'ಸಲ್ಲಿಸಿ' : 'Submit for Verification'}</Button>
              </form>
            )}
          </CardContent>
        </Card>
      )}

      {view === 'map' && <LeafletMap centers={filtered} locale={locale} />}

      <div className="grid gap-4 sm:grid-cols-2">
        {filtered.map((c) => {
          const dist = userCoords
            ? haversineKm(userCoords.lat, userCoords.lng, c.latitude, c.longitude).toFixed(1)
            : null;
          return (
            <Card key={c.id}>
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="text-lg">
                    {locale === 'kn' ? c.name_kn : c.name_en}
                  </CardTitle>
                  <Badge variant="eligible">{c.taluk}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <p className="text-slate-700 flex items-start gap-2">
                  <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-forest-700" />
                  <span>{locale === 'kn' ? c.address_kn : c.address_en}</span>
                </p>
                <p className="text-xs text-muted-foreground">{c.working_hours}</p>
                {dist && (
                  <p className="text-xs font-bold text-forest-700">~{dist} km away</p>
                )}
                <div className="flex gap-2 pt-1">
                  <a
                    href={`https://www.openstreetmap.org/directions?to=${c.latitude},${c.longitude}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button size="sm" variant="secondary">
                      {t('directions')} ↗
                    </Button>
                  </a>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
