# System Architecture — GramSahayak

## 1. High-Level Architecture

```mermaid
flowchart TB
    subgraph Client["Client (Browser / PWA on 360px+ Mobile & Desktop)"]
        UI["Next.js App Router UI (EN / KN)"]
        SW["Service Worker + IndexedDB/LocalStorage"]
        Speech["Web Speech API (TTS / STT)"]
        Map["Leaflet + OpenStreetMap"]
    end

    subgraph Server["Next.js Server (Route Handlers & RSC)"]
        MW["Middleware (next-intl + Auth + Security Headers)"]
        API["REST API (/api/*) + Zod Validation + Rate Limiter"]
        Services["Service Layer (src/services/*)"]
        Engine["Deterministic Eligibility Engine (src/engine/*)"]
        AI["Gemini Orchestrator (Retrieval + Prompt Guard + Zod)"]
    end

    subgraph Data["Data & External Services"]
        Supa["Supabase (PostgreSQL + RLS + Auth)"]
        Gemini["Google Gemini API (GEMINI_MODEL)"]
        OSM["OSM Tile Servers & Nominatim"]
    end

    UI --> MW --> API
    UI --> SW
    UI --> Speech
    UI --> Map --> OSM
    API --> Services
    Services --> Engine
    Services --> Supa
    API --> AI
    AI --> Supa
    AI --> Gemini
```

## 2. Layered Code Organization
- **Presentation (`src/app/[locale]`, `src/components`)**: Pure UI, forms, accessibility, `next-intl` translations. Zero eligibility logic.
- **API (`src/app/api`)**: Input validation (Zod), auth/role checks, rate limiting, consistent JSON envelope `{ success, data, error, meta }`.
- **Services (`src/services`)**: Business logic, Supabase queries, audit logging, orchestration.
- **Engine (`src/engine`)**: Pure TypeScript functions for unit conversion, condition evaluation, nested `all_of`/`any_of` groups, scoring, and household de-duplication.
- **Lib (`src/lib`)**: Infrastructure clients (`supabase/`, `gemini/`, `pdf/`, `security/`, `localization/`, `env.ts`).

## 3. Justified Dependencies
| Package | Purpose | Justification |
| :--- | :--- | :--- |
| `next`, `react`, `react-dom` | Core framework | App Router, RSC, Route Handlers, `next/font` |
| `next-intl` | Localization | Locale routing (`/en`, `/kn`), SSR/CSR translations, formatters |
| `@supabase/supabase-js`, `@supabase/ssr` | Database & Auth | Cookie-based SSR auth, PostgreSQL, RLS |
| `zod` | Validation | API payloads, env vars, AI structured JSON output |
| `react-hook-form`, `@hookform/resolvers` | Forms | Performant multi-step wizard & admin forms |
| `lucide-react` | Icons | Lightweight tree-shakable accessible icons |
| `tailwindcss`, `class-variance-authority`, `clsx`, `tailwind-merge` | Styling | Design system tokens & shadcn/ui primitives |
| `leaflet`, `react-leaflet` | Maps | OpenStreetMap rendering without Google Maps |
| `recharts` | Charts | Admin impact & analytics visualizations |
| `@google/genai` | AI Assistant | Official Gemini SDK for structured JSON output |
| `vitest`, `@playwright/test`, `@axe-core/playwright` | Testing | Unit, E2E (desktop + 360px mobile), Accessibility |
