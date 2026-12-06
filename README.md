# GramSahayak (ಗ್ರಾಮ ಸಹಾಯಕ್)

**Every eligible family deserves to know its benefits.**  
**ಪ್ರತಿ ಅರ್ಹ ಕುಟುಂಬಕ್ಕೂ ತನ್ನ ಸೌಲಭ್ಯಗಳನ್ನು ತಿಳಿಯುವ ಹಕ್ಕಿದೆ.**

A free, Kannada-first, AI-assisted public-service platform built for rural families and local helpers in **Belagavi district, Karnataka**.

---

## Key Features
- **Bilingual Kannada (`kn`) & English (`en`)** with `next-intl` routing, 100% key parity CI check, and Web Speech API **"🔊 Listen"** read-aloud.
- **Adaptive Smart Scheme Finder:** Mobile-first (360px) wizard with Quick Check, Detailed Check, Helper Mode ("Checking for someone else"), local autosave, and voice number input.
- **Deterministic Eligibility Engine (`src/engine/`):** Pure TypeScript evaluator (never LLM-decided) with guntha/acre/hectare conversions, nested `all_of`/`any_of` groups, exclusions, and "Verification still required" checklists.
- **Verified Belagavi/Karnataka Scheme Directory:** 12 researched schemes (`docs/DATA_SOURCES.md`) with official portal links and last-verified dates.
- **Combined Document Checklist:** De-duplicated across selected schemes with readiness progress bar and print/PDF support.
- **Grounded Gemini AI Assistant:** Server-side `POST /api/ai/chat` with Zod-validated JSON, PII/OTP refusal, official citations, Kannada voice input/output, and graceful fallback when offline or unconfigured.
- **Nearby Application Centers:** OpenStreetMap + Leaflet map + list view with Belagavi's 15 verified taluks, "Near Me" sorting, and user report queue.
- **Family Dashboard & Admin Panel:** Household matching, manual application tracker, data export/delete, and Admin Rule Tester + Verification Queue + Immutable Audit Logs.

---

## Quick Start (≤ 6 Commands)

```bash
pnpm install
cp .env.example .env.local
pnpm check:i18n
pnpm test:unit
pnpm build
pnpm start
```

Open `http://localhost:3000/kn` (Kannada) or `http://localhost:3000/en` (English).

> **Note:** The app runs immediately in **Local Verified-Seed Mode** without Supabase or Gemini keys. See [docs/SETUP_REQUIRED_FROM_HUMAN.md](docs/SETUP_REQUIRED_FROM_HUMAN.md) for connecting live Supabase and Gemini credentials.

---

## Scripts
- `pnpm dev` — Start development server
- `pnpm build` — Production build
- `pnpm lint` — ESLint check
- `pnpm typecheck` — TypeScript strict check
- `pnpm check:i18n` — Verify `en.json` / `kn.json` key parity
- `pnpm test:unit` / `pnpm test:coverage` — Vitest unit tests & coverage
- `pnpm test:integration` — API integration & AI golden set tests
- `pnpm test:e2e` — Playwright Desktop + 360px Mobile + Axe accessibility tests
- `pnpm scan:secrets` — Scan static client bundle for leaked secret patterns

---

## Documentation
See `docs/` for full architecture, PRD, SRS, database ER diagram (`supabase/migrations/0001`–`0014`), data provenance (`docs/DATA_SOURCES.md`), hackathon pitch (`docs/HACKATHON_PITCH.md`), and demo personas (`docs/DEMO_DATA.md`).

## License
[MIT](LICENSE)
