'use client';

import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { SeedCenter } from '@/data/verified-seed';

// Fix default Leaflet marker icon paths in Next.js
const defaultIcon = L.divIcon({
  className: 'gramsahayak-map-pin',
  html: `<div style="width:28px;height:28px;border-radius:9999px;background:#1B4332;border:3px solid #EA580C;box-shadow:0 2px 6px rgba(0,0,0,0.3)"></div>`,
  iconSize: [28, 28],
  iconAnchor: [14, 14],
});

export function LeafletMap({
  centers,
  locale,
}: {
  centers: SeedCenter[];
  locale: 'en' | 'kn';
}) {
  useEffect(() => {
    // Marker icons handled via custom divIcon
  }, []);

  const first = centers[0];
  const centerCoords: [number, number] = first
    ? [first.latitude, first.longitude]
    : [15.8497, 74.4977]; // Belagavi HQ

  return (
    <div className="h-[380px] sm:h-[460px] w-full rounded-2xl overflow-hidden border border-forest-200 shadow-sm">
      <MapContainer
        center={centerCoords}
        zoom={9}
        scrollWheelZoom={false}
        className="h-full w-full z-10"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {centers.map((c) => (
          <Marker key={c.id} position={[c.latitude, c.longitude]} icon={defaultIcon}>
            <Popup>
              <div className="space-y-1 text-sm">
                <div className="font-bold">{locale === 'kn' ? c.name_kn : c.name_en}</div>
                <div className="text-xs">{locale === 'kn' ? c.address_kn : c.address_en}</div>
                <a
                  href={`https://www.openstreetmap.org/directions?to=${c.latitude},${c.longitude}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-forest-700 underline text-xs font-semibold block pt-1"
                >
                  {locale === 'kn' ? 'ದಾರಿ ತೋರಿಸಿ (OSM)' : 'Get Directions (OSM)'} ↗
                </a>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
