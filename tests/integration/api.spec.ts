import { describe, it, expect } from 'vitest';
import { NextRequest } from 'next/server';
import { GET as getSchemesRoute } from '@/app/api/schemes/route';
import { GET as getCentersRoute } from '@/app/api/centers/route';
import { POST as evaluateRoute } from '@/app/api/eligibility/evaluate/route';
import { POST as aiChatRoute } from '@/app/api/ai/chat/route';

describe('API Route Handlers Integration', () => {
  it('GET /api/schemes returns published schemes envelope', async () => {
    const req = new NextRequest('http://localhost:3000/api/schemes');
    const res = await getSchemesRoute(req);
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.success).toBe(true);
    expect(Array.isArray(json.data)).toBe(true);
    expect(json.data.length).toBeGreaterThanOrEqual(10);
  });

  it('GET /api/centers filters by taluk', async () => {
    const req = new NextRequest('http://localhost:3000/api/centers?taluk=Gokak');
    const res = await getCentersRoute(req);
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.success).toBe(true);
    expect(json.data.every((c: { taluk: string }) => c.taluk === 'Gokak')).toBe(true);
  });

  it('POST /api/eligibility/evaluate validates input & evaluates deterministically', async () => {
    const req = new NextRequest('http://localhost:3000/api/eligibility/evaluate', {
      method: 'POST',
      body: JSON.stringify({
        locale: 'kn',
        profile: {
          state: 'Karnataka',
          district: 'Belagavi',
          occupations: ['farmer'],
          land_size: 2,
          land_unit: 'acre',
          ration_card: 'BPL',
        },
      }),
    });
    const res = await evaluateRoute(req);
    expect(res.status).toBe(200);
    const json = await res.json();
    expect(json.success).toBe(true);
    const pmk = json.data.find((d: { slug: string }) => d.slug === 'pm-kisan');
    expect(pmk?.status).toBe('potentially_eligible');
  });

  it('POST /api/ai/chat rejects empty message with 400', async () => {
    const req = new NextRequest('http://localhost:3000/api/ai/chat', {
      method: 'POST',
      body: JSON.stringify({ message: '', locale: 'en' }),
    });
    const res = await aiChatRoute(req);
    expect(res.status).toBe(400);
    const json = await res.json();
    expect(json.success).toBe(false);
    expect(json.error.code).toBe('VALIDATION_ERROR');
  });
});
