# Kannada Localization Review Tracker — GramSahayak

All Kannada UI strings (`messages/kn.json`) and scheme/document translations are drafted in simple, respectful Kannada (`kn_review_status = needs_review`). Before public launch, a native Kannada speaker from North Karnataka / Belagavi should review:

1. `messages/kn.json` — All navigation, wizard questions, status labels, error messages, and disclaimers.
2. `supabase/seed/02_categories_documents.sql` — Category & document names (e.g., ಪಹಣಿ / RTC, ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ, ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ).
3. `supabase/seed/03_schemes_verified.sql` — Scheme descriptions, benefits, and application steps.
4. `supabase/seed/04_rules.sql` — Plain-language `explanation_kn` strings for eligibility conditions.
5. `src/app/[locale]/(public)/privacy/page.tsx` & `terms/page.tsx` — Legal/privacy terminology in Kannada.
