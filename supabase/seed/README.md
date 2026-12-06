# Seed Data Provenance — GramSahayak

Every record in `supabase/seed/` is sourced from official Government of India and Government of Karnataka portals checked on **2026-12-06**. See `docs/DATA_SOURCES.md` for full URLs and verification notes.

## Execution Order
1. `01_locations.sql` — Karnataka & Belagavi District (15 verified taluks from `belagavi.nic.in`)
2. `02_categories_documents.sql` — 9 scheme categories & 10 canonical documents (EN/KN)
3. `03_schemes_verified.sql` — 12 researched schemes (11 `published`, 1 `needs_verification`)
4. `04_rules.sql` — Deterministic eligibility rules & exclusions
5. `05_centers_verified.sql` — Belagavi district & taluk service offices (with verification status)
