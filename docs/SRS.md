# Software Requirements Specification (SRS) — GramSahayak

## 1. System Overview
GramSahayak is a full-stack Next.js (App Router, TypeScript strict) web application backed by Supabase (PostgreSQL, Auth, RLS) and Google Gemini API (server-side structured JSON), with OpenStreetMap/Leaflet for geospatial center discovery.

## 2. Architecture Constraints
- **No Python / FastAPI:** All backend logic runs in Next.js Route Handlers, Server Actions, and modular TypeScript services (`src/services/`).
- **Deterministic Eligibility:** `src/engine/` is pure TypeScript with zero network or LLM dependencies.
- **Data Provenance:** Every scheme and center record tracks `source_url`, `verification_status`, and `last_verified_at`.
- **Locale Routing:** All citizen and admin pages live under `src/app/[locale]/` (`/en/...`, `/kn/...`) powered by `next-intl`.

## 3. External Interfaces
1. **Supabase PostgreSQL & Auth:** SSR cookie-based sessions via `@supabase/ssr`. Admin operations requiring elevated privileges use server-only service-role client after verifying role in `admin_users`.
2. **Google Gemini API:** Server-side `POST /api/ai/chat` using `@google/genai` (or REST fetch) with model configured via `GEMINI_MODEL` env var.
3. **OpenStreetMap / Nominatim:** Client-side Leaflet map with OSM tiles; optional geocoding with caching and compliant `User-Agent`.
4. **Web Speech API:** Browser `SpeechRecognition` (kn-IN / en-IN) and `speechSynthesis` with feature detection and graceful fallback.

## 4. Data Requirements
- Minimum 27 relational tables (see `docs/DATABASE_SCHEMA.md`).
- All tables enforce `created_at` / `updated_at` triggers and strict RLS policies.
- Guest data (finder draft, last results, local checklist) stored in `localStorage` / `IndexedDB` until user opts to save to an account.

## 5. Error Handling & Resilience
- Every page implements loading skeletons, empty states, error states with retry, and offline banners.
- AI Chat degrades gracefully to verified scheme keyword search + FAQ links if `GEMINI_API_KEY` is missing, rate-limited, or fails.
- Local/Dev fallback mode: if Supabase env vars are not yet configured, clearly bannered local seed mode allows UI/engine testing while `docs/SETUP_REQUIRED_FROM_HUMAN.md` guides Supabase setup.
