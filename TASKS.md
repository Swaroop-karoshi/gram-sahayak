# TASKS.md — GramSahayak Master Task Tracker

**Team Owners:**
- **M1:** Frontend & UI/UX
- **M2:** Backend & Database
- **M3:** Eligibility Engine & AI
- **M4:** Maps, Localization, Testing & Integration

| Task ID | Phase | Description | Priority | Owner | Data Verification | Dependencies | Acceptance Criteria | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| T1.1 | 1. Foundation | Initialize docs, `TASKS.md`, `CHANGELOG.md`, `PROGRESS_REPORT.md` | P0 | M1/M2 | — | None | All Section 22 docs created | `[x]` |
| T1.2 | 1. Foundation | Scaffold Next.js App Router, TS strict, Tailwind, shadcn/ui, `next-intl` | P0 | M1 | — | T1.1 | `pnpm build`, `lint`, `typecheck` pass | `[ ]` |
| T1.3 | 1. Foundation | Configure Supabase clients (browser/server/admin), Zod env, security headers | P0 | M2 | — | T1.2 | No service role in client bundle | `[ ]` |
| T1.4 | 1. Foundation | Configure GitHub Actions CI & secret scan | P0 | M4 | — | T1.2 | `.github/workflows/ci.yml` valid | `[ ]` |
| T2.1 | 2. UI/UX & Public | Design system tokens, `Noto Sans Kannada` + `Inter`, custom SVGs | P0 | M1 | — | T1.2 | 360px Kannada renders cleanly | `[ ]` |
| T2.2 | 2. UI/UX & Public | Bilingual Navbar, Footer, LanguageSwitcher, MobileMenu, ListenButton | P0 | M1 | — | T2.1 | Switcher preserves state | `[ ]` |
| T2.3 | 2. UI/UX & Public | Homepage (Hero, How It Works, Categories, Impact Counters, Trust) | P0 | M1 | — | T2.2 | No fake counts; EN+KN complete | `[ ]` |
| T2.4 | 2. UI/UX & Public | Static pages (About, How It Works, Help, Contact, Privacy, Terms, Data & Sources, A11y) | P0 | M1 | — | T2.2 | Legal draft notice included | `[ ]` |
| T3.1 | 3. DB & Auth | Write 14 ordered SQL migrations (`0001`–`0014`) + RLS policies | P0 | M2 | — | T1.3 | All tables, indexes, RLS defined | `[ ]` |
| T3.2 | 3. DB & Auth | Auth pages (Login, Register, Forgot Password, Callback) + role guard | P0 | M2 | — | T3.1 | Cookie SSR auth + role check | `[ ]` |
| T3.3 | 3. DB & Auth | RLS automated test suite (`tests/rls/`) | P0 | M4 | — | T3.1 | Isolation & anon tests written | `[ ]` |
| T4.1 | 4. Scheme Data | Research official sources for 10–15 Belagavi/Karnataka schemes | P0 | M3/M4 | All Members | T3.1 | `docs/DATA_SOURCES.md` complete | `[ ]` |
| T4.2 | 4. Scheme Data | Author SQL seed scripts (`01_locations` through `05_centers`) | P0 | M2 | M4 | T4.1 | Verified seeds + local fallback | `[ ]` |
| T5.1 | 5. Engine | Implement `src/engine/` (types, units, conditions, evaluator, scoring, household) | P0 | M3 | — | T4.1 | Pure TS, zero network/LLM | `[ ]` |
| T5.2 | 5. Engine | Unit tests (`tests/unit/engine/`) covering all edge cases | P0 | M3 | — | T5.1 | ≥ 90% coverage on `src/engine` | `[ ]` |
| T5.3 | 5. Engine | `/api/eligibility/evaluate` & `/history` route handlers | P0 | M2 | — | T5.1 | Zod-validated JSON envelope | `[ ]` |
| T6.1 | 6. Finder & Schemes | Adaptive Guided Scheme Finder Wizard (Quick/Detailed, Helper Mode, Autosave, Voice) | P0 | M1 | — | T5.3 | Works at 360px, guest mode | `[ ]` |
| T6.2 | 6. Finder & Schemes | Eligibility Results page (3 classes, condition checklists, verify items) | P0 | M1 | — | T6.1 | Never outputs "You are eligible" | `[ ]` |
| T6.3 | 6. Finder & Schemes | Browse/Search Schemes & Scheme Details page | P0 | M1 | — | T4.2 | Official links, verified badge | `[ ]` |
| T6.4 | 6. Finder & Schemes | De-duplicated Document Checklist + Print + Kannada PDF | P0/P1 | M1/M4 | — | T6.3 | Print & PDF work in Kannada | `[ ]` |
| T7.1 | 7. AI Assistant | `/api/ai/chat` with retrieval, prompt-injection guard, Zod JSON, fallback | P1 | M3 | — | T4.2 | Model from `GEMINI_MODEL` | `[ ]` |
| T7.2 | 7. AI Assistant | Chat UI + Kannada Voice Input/Output + Floating Scheme Context button | P1 | M1 | — | T7.1 | Graceful STT/TTS fallback | `[ ]` |
| T7.3 | 7. AI Assistant | AI Golden Evaluation Suite (`tests/ai/`, ≥ 25 EN/KN questions) | P1 | M3 | — | T7.1 | Refuses OTP/Aadhaar & invention | `[ ]` |
| T8.1 | 8. Centers & Maps | Leaflet/OSM Map + List + Taluk fallback + Near Me + Report form | P1 | M4 | M4 | T4.2 | Lazy-loaded, no Google Maps | `[ ]` |
| T9.1 | 9. Family Dashboard | Dashboard Overview, Family Members CRUD, Household Matching | P1 | M1/M2 | — | T5.1 | No double-counted benefits | `[ ]` |
| T9.2 | 9. Family Dashboard | Saved Schemes, Manual Application Tracker, Reminders, Export/Delete Account | P1 | M2 | — | T9.1 | Explicit manual-tracking notice | `[ ]` |
| T10.1 | 10. Admin Panel | Admin Overview, Schemes CRUD, Rule Builder + Live Rule Tester | P0 | M1/M2 | — | T5.1 | No JSON typing needed | `[ ]` |
| T10.2 | 10. Admin Panel | Verification Queue, Centers CSV Import, Users, AI Config, Audit Logs, Analytics | P0/P1 | M2 | — | T10.1 | Editor cannot publish alone | `[ ]` |
| T11.1 | 11. PWA & Hardening | PWA manifest, Service Worker, OfflineBanner, FeedbackWidget, Share | P1 | M4 | — | T6.4 | Offline shell + cached results | `[ ]` |
| T11.2 | 11. PWA & Hardening | Playwright E2E (desktop + 360px mobile), Axe A11y, Security & Secret Scan | P0 | M4 | — | All | All quality gates green | `[ ]` |
| T12.1 | 12. Delivery | Final README, `FINAL_REPORT.md`, screenshots, `PROGRESS_REPORT.md` | P0 | All | — | T11.2 | Complete deliverable verified | `[ ]` |
