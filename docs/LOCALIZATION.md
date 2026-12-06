# Localization Guide — GramSahayak

## 1. Architecture
- Powered by `next-intl` with `[locale]` routing (`/en/*` and `/kn/*`).
- Static UI strings live in `messages/en.json` and `messages/kn.json`.
- **Key Parity Gate:** `scripts/check-i18n-keys.ts` runs in CI and fails if `kn.json` is missing any key present in `en.json`.
- Dynamic database content (schemes, rules, documents) uses translation tables (`scheme_translations`, `document_translations`) with English fallback + visible *"English fallback"* indicator if Kannada is missing.

## 2. Kannada Writing Guidelines
- Write natural, respectful, everyday Kannada (ಸರಳ ಕನ್ನಡ), not stiff literal translations.
- Keep official scheme names recognizable (e.g., `PM-KISAN (ಪಿಎಂ-ಕಿಸಾನ್)`, `Gruha Lakshmi (ಗೃಹ ಲಕ್ಷ್ಮಿ)`).
- Explain bureaucratic terms in plain words (e.g., BPL ಕಾರ್ಡ್, ಪಹಣಿ / RTC, ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ).
- Format currency using Indian grouping (`₹2,000`, `₹1,20,000`).
- Machine-drafted Kannada records are flagged `kn_review_status = needs_review` in DB and tracked in `docs/KANNADA_REVIEW.md` for native speaker sign-off.
