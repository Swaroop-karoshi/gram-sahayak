# Testing Strategy — GramSahayak

## 1. Test Pyramid
1. **Unit Tests (`tests/unit/` via Vitest):**
   - `src/engine/` (conditions, evaluator, units, scoring, household) — target ≥ 90% coverage.
   - Zod validators & security utilities.
   - i18n key parity (`en.json` vs `kn.json`).
2. **Integration Tests (`tests/integration/` via Vitest):**
   - API route handlers (validation, error envelopes, auth/role guards, rate limiting).
   - AI assistant response schema validation & fallback behavior (mocked Gemini).
3. **RLS Tests (`tests/rls/`):**
   - Verify cross-user isolation, anon read restrictions (only published+verified), non-admin write denial, and immutable audit logs against local/dev Supabase.
4. **AI Evaluation (`tests/ai/`):**
   - ≥ 25 Kannada & English golden questions verifying grounded answers, refusal to fabricate, language matching, and PII/OTP refusal.
5. **End-to-End & Accessibility (`tests/e2e/`, `tests/a11y/` via Playwright + Axe):**
   - Desktop (1280×800) and Mobile (360×800) viewports.
   - Guest finder → results → scheme details → checklist → print/PDF.
   - Language switch mid-flow preserving state.
   - Centers map/list + geolocation-denied fallback.
   - AI chat happy path & graceful fallback.
   - Admin verification workflow.
   - Axe WCAG 2.1 AA checks on key pages in both `en` and `kn`.

## 2. Quality Gates
All of the following must pass before delivery:
- `pnpm lint`
- `pnpm typecheck`
- `pnpm check:i18n`
- `pnpm test:unit`
- `pnpm build`
- `pnpm scan:secrets`
- `pnpm test:e2e`
