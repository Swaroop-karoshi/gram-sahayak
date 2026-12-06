# GRAMSAHAYAK — MASTER BUILD PROMPT (for Antigravity)

> Paste this whole file into Antigravity as the project brief. Also save it in the repo as `docs/MASTER_PROMPT.md` so every agent can re-read it.

---

## 0. HOW YOU (THE AGENT) MUST WORK

You are a team of senior specialists acting as one: product manager, full-stack architect, UI/UX designer, Kannada localization lead, AI engineer, database/security engineer, QA engineer and technical writer.

**The deliverable is a real, working, deployable product, not a demo.** It will be shown at the *Make for Belagavi* hackathon by a startup team, and it must be good enough that a real farmer, a woman in a village, or a student in Belagavi district can use it on a low-end Android phone and benefit from it.

### Non-negotiable working rules

1. **Plan first, then build.** Write the docs and plan before major code (Section 22).
2. **Work in phases.** Finish a phase, run it, test it, fix it, then continue. Never move on with a broken build.
3. **Everything must actually work.** No dead buttons, no placeholder pages, no "coming soon" in P0/P1 features, no lorem ipsum, no mocked eligibility decisions.
4. **Run it yourself.** After each phase: install, build, lint, type-check, run tests, start the dev server, and use the browser to click through the flows you built (desktop and a ~360px mobile viewport). Capture screenshots as artifacts. Fix what you find.
5. **Never fabricate government data.** No invented scheme benefits, amounts, links, eligibility rules, offices, phone numbers or application centers. If something cannot be verified from an official source, mark it `needs_verification` and do not present it as confirmed (Section 9 and 20).
6. **Deterministic eligibility, AI explains.** The LLM never decides eligibility.
7. **Kannada is a first-class language, not an afterthought.** Every user-facing screen works fully in Kannada (Section 12).
8. **Ask the human only when truly blocked** (API keys, Supabase project credentials). When blocked, generate `docs/SETUP_REQUIRED_FROM_HUMAN.md` with exact click-by-click steps, make the app run in a clearly labelled local/dev mode meanwhile, and continue building everything else.
9. **Keep a living log.** Maintain `TASKS.md`, `CHANGELOG.md` and a `PROGRESS_REPORT.md` updated at the end of every phase with what is done, what is partially done, what is not done, and known bugs. Never claim something is complete unless it was built *and* tested.
10. **If context runs long**, summarize state into `PROGRESS_REPORT.md` and continue from it; do not restart or rewrite finished work.

---

## 1. PRODUCT

**Name:** GramSahayak (ಗ್ರಾಮ ಸಹಾಯಕ್)
**Tagline (EN):** Every eligible family deserves to know its benefits.
**Tagline (KN):** ಪ್ರತಿ ಅರ್ಹ ಕುಟುಂಬಕ್ಕೂ ತನ್ನ ಸೌಲಭ್ಯಗಳನ್ನು ತಿಳಿಯುವ ಹಕ್ಕಿದೆ.

**One-line pitch:** A free, Kannada-first, AI-assisted platform that tells a rural family which government schemes they may qualify for, what documents to gather, how to apply, and where to go nearby.

**The problem:** Millions of eligible rural families miss welfare benefits because they don't know the scheme exists, can't understand eligibility rules written in bureaucratic English, don't know which documents they need, and don't know where to apply.

**Initial geography:** Belagavi district, Karnataka. Architecture must allow adding other districts and states with data only, no code changes.

**Primary users:** farmers, agricultural labourers, women, students, senior citizens, persons with disabilities, unemployed youth, small business owners, economically weaker households. Many have low digital literacy, basic Android phones, slow networks, and prefer Kannada. Also secondary users: **helpers** (a Grama One operator, ASHA worker, teacher, or a son/daughter) who use the app on behalf of a family. Support a "Helping someone else" mode.

**Product principles:** Trust, simplicity, honesty about uncertainty, privacy, accessibility, speed on bad networks.

---

## 2. TECH STACK (fixed)

- **Frontend:** Next.js (App Router), TypeScript (strict), Tailwind CSS, shadcn/ui, Lucide icons, React Hook Form, Zod, Recharts (only where it adds value).
- **Backend:** Next.js Route Handlers and Server Actions (only where appropriate), modular service layer. **No Python / FastAPI.**
- **Database/Auth/Storage:** Supabase (PostgreSQL, Auth, Row Level Security, Storage if needed).
- **AI:** Google Gemini API, server-side only, structured JSON output. Model name must come from an env var (`GEMINI_MODEL`) so it can be changed without code edits.
- **Maps:** OpenStreetMap + Leaflet + React Leaflet; OSM-compatible geocoding (e.g., Nominatim, respecting usage policy with caching and a proper User-Agent) and routing links. **No Google Maps.**
- **Testing:** Vitest (unit), Playwright (e2e, including mobile viewport), Axe (accessibility), plus RLS tests against a local Supabase.
- **Deployment target:** Vercel + Supabase. Never commit secrets. Provide `.env.example`.
- **Package manager:** pnpm (or npm if pnpm is unavailable). Keep dependencies minimal and justified.

---

## 3. DESIGN SYSTEM AND UX

The product must look **polished, trustworthy and distinctive** — like a well-funded public-service product, not a template and not a generic AI dashboard.

**Visual identity**
- Primary: deep forest green. Surfaces: warm off-white and very light green. Text: dark charcoal. Accent: small saffron touches (CTA highlights, icons, progress). Semantic colors for status (green = potentially eligible, amber = needs info, grey/red-muted = not currently eligible) that also work for color-blind users (always pair color with icon + text).
- Rounded cards (large radius), minimal shadows, generous spacing, strong typographic hierarchy.
- Subtle, purposeful motion only (page transitions, progress, card hover). Respect `prefers-reduced-motion`.
- Avoid: heavy gradients, glassmorphism, clutter, tiny text, rainbow palettes, stock corporate photos.
- Create custom SVG illustrations (rural family with a phone, farmer in a field, woman with documents, student, elder, map pin/center). Keep them lightweight. Include a simple logo and favicon, PWA icons and an Open Graph share image.

**Typography**
- Use a font stack with excellent Kannada support (e.g., Noto Sans Kannada paired with Inter or similar), self-hosted via `next/font` for performance. Verify Kannada conjuncts and numerals render correctly on small Android screens. Base font size ≥ 16px; Kannada text slightly larger line-height.

**Mobile-first and low-literacy-friendly**
- Design at 360px width first, then scale up to tablet and desktop.
- Touch targets ≥ 48px. One question per screen in the finder wizard on mobile.
- Plain language. Short sentences. Icons beside every major option. Visual choice cards instead of dropdowns where possible (occupation, yes/no).
- Every key screen has a **"🔊 Listen"** button that reads the content aloud in Kannada/English (Web Speech API where supported, with graceful fallback message).
- Big, obvious primary action on every screen. Persistent, always-visible language switcher (ಕನ್ನಡ / English).

**Performance targets (low-end phones, 3G/4G)**
- Lighthouse mobile: Performance ≥ 85, Accessibility ≥ 95, Best Practices ≥ 90, SEO ≥ 90 on key pages.
- Optimize fonts, images, bundle size, lazy-load map and charts. Use skeletons for loading states.

**Accessibility (WCAG 2.1 AA)**
- Keyboard navigable, visible focus rings, proper labels/ARIA, error summaries, sufficient contrast, no information by color alone, screen-reader-friendly headings and landmarks, form errors in the selected language.

**Every screen must have:** loading state, empty state, error state (with retry), success state, and offline/slow-network message where relevant.

---

## 4. PROGRESSIVE WEB APP AND LOW-CONNECTIVITY SUPPORT (P1)

- Installable PWA (manifest, icons, service worker).
- Cache the app shell, the scheme list, scheme details already viewed, and the user's last results and document checklist for offline viewing.
- Show a clear "You are offline — showing saved information" banner. Queue non-critical writes (e.g., checklist ticks) and sync when back online.
- Eligibility finder form state is auto-saved locally so a dropped connection never loses progress.

---

## 5. SITE MAP

### Public
Home · About · How It Works · Find Schemes (guided finder) · Browse Schemes (search/filter) · Scheme Details · Nearby Centers (map) · AI Assistant · Help & FAQ · Contact · Privacy Policy · Terms · **Data & Sources** (transparency page listing sources and last verification dates) · Accessibility Statement.

### User (authenticated)
Register · Login (email + password, and magic link; phone OTP only if Supabase is configured for it) · Dashboard · Family Profile & Members · My Matches · Saved Schemes · Document Checklists · Application Guidance · Application Tracker · Settings (language, data export, delete account).

### Admin (authenticated + role-protected)
Admin Login · Overview Dashboard · Scheme Management · Eligibility Rules Builder · Document Management · Application Center Management · Data Verification Queue · User Management · AI Assistant Configuration (prompts, safety rules, enabled languages) · Audit Logs · Analytics.

**Guest mode:** The finder and results work **without registration**. Account creation is offered *after* results ("Save these results and track your applications"). Guest data stays in the browser unless the user opts in to save.

---

## 6. HOMEPAGE

Responsive navbar: logo, Home, Find Schemes, Browse Schemes, Application Centers, About, language selector, Login, primary CTA **Find My Schemes**. Mobile hamburger/bottom-sheet menu.

**Hero**
- Heading: "Discover Government Schemes You and Your Family Deserve."
- Sub: "Answer a few simple questions and discover government schemes that may be available to your family. Get eligibility guidance, document checklists and nearby application assistance in Kannada and English."
- CTAs: **Find Schemes for Me** (primary) · **Explore Government Schemes** (secondary).
- Original illustration of a rural Indian family using a smartphone. Kannada version of all copy, written naturally.

**Sections:** Trust strip (ministry/department names as text only — never use government logos or imply official endorsement) → How it works (4 steps) → Scheme categories (Farmers, Women, Students, Senior Citizens, Employment, Housing, Healthcare, Financial Assistance, Rural Development; each links to filtered browse) → Why GramSahayak (Kannada-first, personalized, clear eligibility, document checklists, nearby centers, AI help, free & private) → **Live impact counters** (schemes covered, centers listed, families helped — real counts from the database; show nothing rather than fake numbers) → Trust & Transparency (results are preliminary; final approval rests with the authority; official links; verify before applying; "We are not a government website") → FAQ preview → Footer (About, Contact, Privacy, Terms, Data & Sources, Official resources, Language options, disclaimer).

SEO: metadata, Open Graph, structured data, sitemap, robots, `hreflang` for en/kn.

---

## 7. SMART SCHEME FINDER (the heart of the product)

A guided, resumable, mobile-first multi-step wizard with progress indicator, back/next, autosave, and a "Why do we ask this?" helper on every question. Collect **only** what eligibility needs. Every sensitive field is optional with a "Prefer not to say" option, and the app explains the consequence (e.g., "Some schemes may show as 'needs more information'").

**Steps**
1. **Location:** State, District, Taluk, Village, PIN. Default Karnataka → Belagavi; other districts selectable if data exists. Offer "Use my location" (permission-based) with manual fallback. Taluk/village lists come from the database, not hardcoded.
2. **Personal:** Age (or date of birth), gender (optional), marital status (only if any active scheme rule uses it), disability status (optional), social category (only asked if an active scheme rule needs it, with a clear reason).
3. **Occupation:** visual multi-select cards: Farmer, Agricultural labourer, Student, Unemployed, Salaried employee, Self-employed, Small business owner, Homemaker, Senior citizen, Other.
4. **Finances:** annual family income (exact or range), ration card type (APL/BPL/AAY/PHH/None/Don't know), BPL status. Plain-language help text and examples.
5. **Land:** owns agricultural land? size + unit (acre, guntha, hectare; convert internally), irrigation, owner/tenant/sharecropper, whether land records are in own name.
6. **Family:** members, children, students, senior citizens, dependents, plus other relevant household facts (e.g., widow, single girl child, pregnant/lactating — only if a scheme rule requires it).
7. **Review:** show everything, each section editable, privacy explanation in plain language.
8. **Results:** run the eligibility engine and show results (Section 8).

Questions shown must be **driven by the active rule set** (adaptive): don't ask about land if no active scheme depends on it for this user's occupation. Provide a "Quick check (3 questions)" and a "Detailed check" option.

**Helper mode:** "Checking for someone else" toggle that changes wording from "you" to "they".

**Voice input:** let users answer key questions by speaking in Kannada/English where the browser supports it, with confirmation of what was heard.

---

## 8. ELIGIBILITY ENGINE (deterministic, tested, explainable)

Implement in `src/engine/` as pure, framework-independent TypeScript (`types.ts`, `conditions.ts`, `evaluator.ts`, `scoring.ts`). No network calls, no LLM calls inside the engine.

**Rule model (stored in DB as structured JSONB per condition row; relational metadata around it):**
- `field` (age, occupation, annual_income, land_acres, district, state, gender, category, ration_card, family_size, …)
- `operator` (eq, neq, in, not_in, gte, lte, between, exists, boolean)
- `value`
- `rule_type`: `mandatory` | `exclusion` | `preferred` | `verification_only`
- `severity` / weight, `explanation_en`, `explanation_kn`, `source_reference`
- Composite logic: `all_of` / `any_of` groups with nesting.

**Evaluation for each scheme:**
1. Skip schemes not `published` + `verified` (or label unverified ones clearly as such and never as confirmed matches).
2. Check geography, scheme validity dates and active status.
3. Evaluate each condition → `satisfied` | `failed` | `unknown` | `needs_verification`.
4. Evaluate exclusions (a matched exclusion → *Not Currently Eligible*, with the reason).
5. Produce a structured result.

**Result classes**
- **Potentially Eligible** — all known mandatory conditions satisfied, no exclusion triggered, nothing mandatory unknown.
- **Needs More Information** — one or more mandatory conditions can't be evaluated. List exactly what's missing and offer to answer it inline.
- **Not Currently Eligible** — at least one mandatory condition is confirmed failed or an exclusion applies. Show why in plain language and what could change it.
- Within Potentially Eligible, always include **"Verification still required"** items (e.g., PM-KISAN land-record, e-KYC and exclusion checks). Never output "You are eligible" or "You will receive".

**Presentation**
- Show condition checklists (✔ satisfied, ❓ needs info, ✖ not met, 🔎 verify with officials), not arbitrary percentages. If a numeric indicator is shown, label it "Profile match indicator — not a probability of approval" and compute it transparently from the satisfied/total conditions.
- Rank results by: potentially eligible first, benefit relevance, then category.
- Each result card: scheme name (official name preserved), one-line benefit, status chip, "Why this matched", "What to verify", buttons (View details, Documents, Save, Where to apply).

**Household-level matching:** run per family member and at household level, avoiding double-counting and respecting "one benefit per family/household" rules from scheme data.

**Persistence:** store each assessment (inputs snapshot + rule-set version + results) so results are reproducible and auditable. Guests' results stay local.

**Engine tests (required, in `tests/unit`):** meets all requirements; fails a mandatory rule; missing information; outside geography; passes general rules but hits an exclusion; scheme expired; scheme unverified; boundary values (age exactly at limit, income exactly at limit); unit conversions (guntha/acre/hectare); nested any/all groups; household de-duplication. Target ≥ 90% coverage of `src/engine`.

---

## 9. SCHEME DATA (accuracy over quantity)

Seed **10–15 schemes** relevant to Belagavi/Karnataka, researched **only from official sources** (e.g., myscheme.gov.in, sevasindhu.karnataka.gov.in, raitamitra.karnataka.gov.in, pmkisan.gov.in, relevant department sites, Belagavi district site). Candidate list — include a scheme only after verifying that it currently exists and is active:

- Agriculture: PM-KISAN, PM Fasal Bima Yojana, relevant Karnataka agriculture assistance (e.g., Krishi Bhagya — verify current status), Raitha Vidya Nidhi (verify).
- Women: Gruha Lakshmi, Udyogini (verify).
- Food/Welfare: Anna Bhagya, applicable rural housing assistance.
- Senior citizens: applicable old-age/social-security pensions (Sandhya Suraksha, Indira Gandhi National Old Age Pension — verify names).
- Employment: MGNREGA, Yuva Nidhi (verify).
- Students: Karnataka scholarships (SSP — verify).
- Healthcare: e.g., Ayushman Bharat/Arogya Karnataka (verify).

**For every scheme store:** official name (EN/KN), short + detailed description, category, target beneficiaries, state/district applicability, responsible department, benefits (as stated officially), eligibility rules, exclusions, required documents, online application URL, offline instructions, official source URL(s), active status, validity dates if any, verification status, **last verified date**, verified-by, created/updated timestamps.

**Verification rule:** Use web research tools during development to read official pages. For each scheme record the exact source URL and date checked. If a field can't be confirmed, set it to `null`, set `verification_status = needs_verification`, and show users: "This scheme's details are awaiting official verification. Please check the official portal." Do **not** express its eligibility rules as confirmed. Produce `docs/DATA_SOURCES.md` listing every scheme, source URL, date checked, and unresolved gaps.

**Workflow states:** Draft → Pending Verification → Verified → Published → Needs Update → Archived. Only Verified + Published records appear as confirmed information to normal users.

**Kannada content:** natural, simple Kannada for descriptions and explanations; keep official scheme names (and show the English name alongside). Mark machine-drafted Kannada as `kn_review_status = needs_review` in the DB, and surface a small "Kannada text under review" note to admins (not to citizens) until a human reviewer approves. Add a `docs/KANNADA_REVIEW.md` listing all strings/records needing human review by a native speaker before launch.

---

## 10. SCHEME DETAILS PAGE

Display: name (EN + KN), category, department, description, **benefits**, eligibility requirements (plain language, expandable "official wording"), exclusions, required documents, **how to apply** (step-by-step), official online link, offline instructions, nearby centers (map snippet), official sources, **last verified date**, verification badge, disclaimer.

CTAs: **Check My Eligibility** (runs engine against saved/guest profile or opens the finder) · **Save Scheme** · **View Required Documents** · **Find Application Center** · **Visit Official Portal** (only real verified URLs; opens in new tab with `rel="noopener noreferrer"`) · **Listen** · **Share** (WhatsApp/native share with a clean link and a short Kannada message) · **Print**.

Never build a fake application form or imitate a government portal.

---

## 11. DOCUMENT CHECKLIST

Generated per scheme and per user from verified data. Each item: name (EN/KN), required vs optional, plain-language explanation, **where to obtain it** (only verified info), status selector (**Available / Not Available / Need Help**), progress bar, combined "all my documents" view that de-duplicates across schemes (e.g., Aadhaar needed by 5 schemes appears once with "needed for: …"). Save to account (or locally for guests). **Print-friendly and downloadable PDF** checklist in the selected language (use a PDF approach that embeds a Kannada font correctly — test it).

Never require uploading Aadhaar or any sensitive document. No document uploads in the MVP.

---

## 12. LANGUAGE AND LOCALIZATION

- Use a proper i18n system (e.g., `next-intl`) with locale routing (`/en`, `/kn`), message dictionaries (`messages/en.json`, `messages/kn.json`), and no hardcoded UI strings in components.
- Language chosen on first visit (with browser-language suggestion), stored in cookie/profile, switchable everywhere without losing form progress.
- Database content has translation tables; the UI falls back to English **with a visible indicator** when Kannada is missing.
- Date, number and currency formatting by locale (₹, Indian digit grouping; optionally Kannada numerals toggle).
- Architecture ready for Hindi, Marathi (very relevant to Belagavi), Telugu, Tamil: adding a language = adding a dictionary + translation rows.
- Write Kannada copy as a native writer would: simple, respectful, spoken-style where appropriate, not literal translation. Avoid unexplained jargon; explain terms like "BPL", "RTC/Pahani", "income certificate" in simple Kannada.
- Test that all pages work in Kannada at 360px without layout breakage or truncated text.

---

## 13. AI ASSISTANT (Gemini)

**Purpose:** Explain schemes, documents and application steps in simple Kannada or English, answer follow-ups, and guide users — **grounded in the verified database**.

**Architecture**
- Server-only route `POST /api/ai/chat`. Retrieval step: select relevant verified scheme records (keyword + category + optional embedding/trigram search in Postgres) and pass only those as context. Include the user's minimal profile facts *only if the user opted in*, and never names, phone numbers, exact village, or IDs.
- Structured JSON response schema validated with Zod: `{ answer, language, citations[{schemeId, sourceUrl}], follow_up_questions[], needs_clarification, confidence, suggested_actions[] }`. Retry once on invalid JSON, then fall back to a safe message.
- System prompt (stored in admin-configurable settings, versioned) enforces: use only provided context; if the answer isn't in context, say so and point to the responsible department/official portal; never invent amounts, dates, links or eligibility; never state that someone *is* eligible or approved; never guarantee money; never ask for passwords, OTPs, Aadhaar or bank details and warn users not to share them; never impersonate officials; respond in the user's language (detect Kannada/English/Kanglish); keep answers short, with steps; encourage verification at official sources.
- Prompt-injection defense: treat user text and retrieved text as data; strip/ignore instructions inside them.
- Rate limiting per IP/user, token caps, timeouts, graceful degradation (if Gemini fails, show scheme search results and FAQs instead of an error wall).
- Conversation history stored **only with consent** (toggle); otherwise kept in-session. Provide "Delete my chat history".
- Log only non-sensitive metadata (latency, token counts, error codes).

**UI:** mobile-friendly chat with suggested starter questions in Kannada and English (e.g., "ನನಗೆ ಯಾವ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು ಸಿಗಬಹುದು?", "PM-KISAN ಗೆ ಯಾವ ದಾಖಲೆಗಳು ಬೇಕು?", "ನನ್ನ ಹತ್ತಿರ ಅರ್ಹ ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಕೇಂದ್ರ ಎಲ್ಲಿದೆ?"), scheme cards inside answers, source links, **voice input (speech-to-text, kn-IN / en-IN)** and **voice output (text-to-speech)** with feature detection and clear fallback messages. A floating "Ask GramSahayak" button on scheme pages that pre-loads that scheme as context.

**AI evaluation:** create `tests/ai/` with a small golden set (≥ 25 Kannada and English questions) checking: grounded answers, refusal to invent, correct language, safe handling of OTP/Aadhaar requests, JSON validity. Run with mocked and (optionally) live Gemini.

---

## 14. NEARBY APPLICATION CENTERS

- Interactive Leaflet/OSM map + list view (toggle), marker clustering, filters (type, taluk, service), search, "Near me" (permission-based) with manual taluk/village selection fallback, distance sorting, "Get directions" deep link (OSM-compatible routing or geo URI), call button when a verified phone exists.
- Center types: Grama One, CSC, Karnataka One, relevant government service offices, department-specific centers.
- Fields: name, type, full address, district, taluk, village, lat/lng, verified services, verified contact info, working hours (if verified), source, `verification_status`, last verified date.
- **Do not invent any center.** Seed only from official/public directories you can cite (e.g., official CSC locator, Karnataka One/Grama One lists, district website). If you cannot fully obtain verified data, seed a **small verified set** plus the district/taluk offices you can confirm, and provide an admin CSV import tool + a "Suggest a center / report incorrect info" form that feeds the verification queue. Clearly label unverified entries.
- Don't claim a center provides a scheme's service unless that link is verified in `center_services`.
- Map must work on low-end phones: lazy-loaded, tile caching, and list-only fallback.

---

## 15. USER DASHBOARD AND FAMILY

- Overview: family profile, total potential matches, "needs more info" count, saved schemes, document readiness %, application tracker summary, recently viewed, suggested schemes, deadlines/reminders (user-set).
- Family members CRUD (relationship, age, occupation, education, disability optional). Per-member and household matching, avoiding double-counted benefits.
- **Reminders:** simple in-app reminders (e.g., "scheme window closes", "documents pending"). Email reminders only if configured.
- **Share with family:** shareable read-only summary link/PDF the user explicitly creates (expires, revocable). Never publish family profiles.
- **Data control:** download my data (JSON), delete my account and all data (hard delete with confirmation), consent management.

---

## 16. APPLICATION GUIDANCE AND TRACKING

- Step-by-step guide per scheme, personalized to what the user already has (documents ready, online vs. offline route).
- Manual tracker with statuses: Not Started, Documents Pending, Ready to Apply, Applied, Under Review, Approved, Rejected. Fields: acknowledgement number (optional, user-entered), date applied, notes, next-step reminder.
- Always display: "These are your own tracking labels, not live government status." Never imply live tracking.

---

## 17. ADMIN PANEL

Protected by server-side role checks **and** database RLS (never frontend-only). Roles: `super_admin`, `content_editor`, `verifier`, `center_manager`, `viewer`. Principle of least privilege; an editor cannot publish without a verifier.

- **Overview:** total/active schemes, schemes needing verification, schemes with stale verification (> N days, configurable), users, assessments run, centers, recent activity, top searched schemes, assessment funnel (anonymized aggregates), most "needs more info" fields (helps improve rules).
- **Scheme management:** create/edit/archive, translations side-by-side (EN | KN), rules builder UI (no JSON typing needed; with a **rule tester** — enter a sample profile and see the engine result live), documents, application steps, links, validity dates, status workflow with required verifier sign-off and source URL.
- **Verification queue:** list of records by status/age; checklist for verifiers; "mark verified" records who/when/source.
- **Centers:** add/edit/verify/archive, map picker for coordinates, CSV import with validation and preview, review of user-submitted corrections.
- **Users:** list, roles, deactivate; no access to private family data beyond what's necessary (privacy by default).
- **AI configuration:** edit/ version system prompt, enable/disable languages, rate limits, safe-answer fallbacks, view anonymized quality feedback.
- **Audit logs:** who, what, when, before/after values for scheme, rule, document, center and role changes; filter/search/export; immutable (insert-only).
- Admin bootstrap: first super-admin is created by a documented one-time script using an env-provided email — **no hardcoded credentials, no default passwords.**

---

## 18. DATABASE (Supabase PostgreSQL)

Use UUID PKs, FKs, unique constraints, check constraints, indexes (including trigram/full-text for scheme search), `created_at`/`updated_at` triggers, and enums for statuses. Use JSONB only for variable rule values, not as a dumping ground.

**Tables (minimum):** `profiles`, `family_members`, `schemes`, `scheme_translations`, `scheme_categories`, `scheme_eligibility_rules`, `scheme_rule_groups`, `scheme_documents`, `documents_master` (+ translations), `scheme_sources`, `scheme_assessments`, `assessment_results`, `saved_schemes`, `user_document_checklists`, `application_centers`, `center_services`, `center_reports`, `application_tracking`, `reminders`, `ai_conversations`, `ai_messages`, `ai_settings`, `admin_users` (roles), `audit_logs`, `locations` (state/district/taluk/village hierarchy), `consents`, `feedback`.

**RLS (mandatory and tested):**
- Users read/write only their own profile, family members, assessments, saved schemes, checklists, tracking, reminders, conversations, consents.
- Public (anon) can read **only** schemes that are published + verified (and related translations/documents/sources/centers marked verified/published).
- Only admin roles can write official data, enforced by policies using a secure role lookup (not a client-editable claim).
- Service-role key used only in server code that truly needs it; never in the browser or in `NEXT_PUBLIC_*` variables.
- Audit-log table is insert-only for everyone except via triggers/server functions.

**Deliverables:** ordered SQL migrations in `supabase/migrations`, seed scripts in `supabase/seed` (verified schemes, documents, locations, centers), generated TypeScript DB types, and `docs/DATABASE_SCHEMA.md` with a Mermaid ER diagram. Support local development with the Supabase CLI so the project can run end-to-end locally with documented commands.

---

## 19. API (Next.js Route Handlers)

Consistent envelope: `{ success, data, error: { code, message }, meta: { page, pageSize, total } }`. Zod validation on every input, auth + authorization checks on every private route, pagination, filtering, sensible HTTP status codes, rate limiting on public/AI/auth-adjacent routes, no sensitive data in logs.

Routes: `/api/auth/profile`; `/api/schemes` (+ `[id]`, `categories`); `/api/eligibility/evaluate` + `/history`; `/api/family` (+ `[id]`); `/api/documents/checklist` (+ `[id]`); `/api/centers` (+ `[id]`, `report`); `/api/ai/chat`; `/api/applications` (+ `[id]`); `/api/saved-schemes`; `/api/reminders`; `/api/me/export`, `/api/me/delete`; `/api/admin/schemes` (+ `[id]`), `/api/admin/centers` (+ `[id]`), `/api/admin/rules`, `/api/admin/verification`, `/api/admin/audit`, `/api/admin/users`. Provide `docs/API_DOCUMENTATION.md` (and an OpenAPI file if feasible).

---

## 20. SECURITY AND PRIVACY

- Supabase Auth with secure cookie sessions (SSR helpers), email verification, password rules, brute-force protection, session expiry.
- Server-side validation, output encoding, strict CSP and security headers, CSRF protection for cookie-authenticated mutations, SQL-injection-safe queries, XSS-safe rendering (sanitize any admin-authored rich text).
- Secrets only in env vars; `.env.example` lists every variable; `.gitignore` excludes `.env*`; a pre-commit/CI secret scan.
- **Privacy by design:** minimal data; no Aadhaar/OTP/password/bank storage; no sensitive data sent to Gemini; no sensitive data in logs; consent screens in plain Kannada/English; retention policy (e.g., inactive guest data purged; AI chats auto-deleted after N days if saved); user can export/delete everything.
- Draft real Privacy Policy and Terms pages in both languages, marked **"Draft — requires legal review before public launch"** in `docs/LEGAL_REVIEW_NEEDED.md` (do not present them to users as lawyer-approved).
- Disclaimers: independent platform, not affiliated with any government body unless formally partnered; informational only; eligibility is preliminary.
- Abuse protection: rate limits, bot protection hooks, safe error messages.
- Write `docs/SECURITY.md` with threat model and run a security review checklist before final delivery.

---

## 21. ANALYTICS AND IMPACT (privacy-respecting)

- Privacy-friendly, cookie-light analytics (or self-built anonymous event counters in Supabase): finder started/completed, language used, top schemes viewed, results by class, "needs more info" fields, center searches. **No personal data** in analytics.
- Admin "Impact" view with charts (Recharts) and an exportable summary for the hackathon pitch and for future government/NGO partners.
- In-app feedback widget ("Was this helpful? 👍/👎 + optional comment") on results, scheme pages and assistant answers — feeds admin dashboard.

---

## 22. DOCUMENTATION (write BEFORE major implementation, keep updated)

Create in `docs/`: `PRD.md`, `SRS.md`, `ARCHITECTURE.md` (Mermaid diagrams), `DATABASE_SCHEMA.md` (Mermaid ER), `API_DOCUMENTATION.md`, `ELIGIBILITY_ENGINE.md`, `AI_ASSISTANT.md`, `DATA_SOURCES.md`, `SECURITY.md`, `TESTING.md`, `DEPLOYMENT.md`, `USER_GUIDE.md` (EN + KN), `HACKATHON_PITCH.md`, `DESIGN_SYSTEM.md`, `LOCALIZATION.md`, `KANNADA_REVIEW.md`, `SETUP_REQUIRED_FROM_HUMAN.md`, `LEGAL_REVIEW_NEEDED.md`, `ROADMAP.md`.

Plus root: `README.md` (what it is, screenshots, quick start in ≤ 6 commands, env vars, scripts, folder map, testing, deployment, contribution guide), `TASKS.md`, `CHANGELOG.md`, `PROGRESS_REPORT.md`, `.env.example`, `CONTRIBUTING.md`, `LICENSE` (ask/choose a sensible default and note it).

**PRD must contain:** problem, vision, personas (e.g., a Belagavi farmer with 2 acres; a young homemaker; a college student; a 68-year-old widow; a Grama One operator helper), journeys, functional/non-functional requirements, MVP scope, future features, success metrics, acceptance criteria.

**HACKATHON_PITCH.md must contain:** problem and gap, solution, innovation (deterministic + explainable eligibility, Kannada-first voice, verified-data provenance), live demo script (3-minute and 7-minute versions with exact clicks and sample profiles), impact story and numbers (only real ones), target audience, sustainability/business model (e.g., B2G licensing to district administrations, CSR/NGO sponsorship, CSC operator tools, premium helper dashboard — while keeping the citizen app free), go-to-market in Belagavi (via Grama One/CSC operators, Gram Panchayats, colleges, farmer groups), competitive differentiation (vs. myScheme: local language, district-level, guided documents, nearby centers, assistant), roadmap, team roles, anticipated judge Q&A, and a one-page slide outline. Also create `docs/DEMO_DATA.md` with 5 ready-made demo personas (farmer, student, widow/elder, homemaker, youth) and their expected result patterns.

---

## 23. TASK MANAGEMENT

`TASKS.md` with 12 phases, small independently assignable tasks, checkboxes, and for each: Task ID, description, priority (P0/P1/P2), owner, dependencies, acceptance criteria, status.

Phases: 1 Foundation · 2 UI/UX & public pages · 3 Database & auth · 4 Scheme management · 5 Eligibility engine · 6 Document checklist · 7 Gemini assistant · 8 Centers & maps · 9 Family dashboard · 10 Admin dashboard · 11 Testing & security · 12 Deployment & pitch.

Owners (4-person team): **Member 1** Frontend & UI/UX · **Member 2** Backend & database · **Member 3** Eligibility engine & AI · **Member 4** Maps, localization, testing & integration. Add a cross-team column "Data verification" assigned to whoever researches official sources (rotate weekly).

---

## 24. TESTING AND QUALITY GATES

**Automated**
- Unit: eligibility engine, unit conversion, validators, i18n key parity (fails CI if `kn.json` is missing keys present in `en.json`).
- Integration: API routes with auth/role cases, service layer, Gemini response validation (mocked).
- RLS tests: user A cannot read user B's profile/family/assessments/checklists/tracking/chats; anon cannot read unpublished/unverified schemes; non-admin cannot write schemes/centers; audit log cannot be edited.
- E2E (Playwright, desktop + 360px mobile): register/login, guest finder → results → scheme details → checklist → print/PDF, save scheme, language switch mid-flow (state preserved), family member add + household matching, tracker, center map/list/near-me-denied fallback, admin create → verify → publish → visible to citizens, AI chat happy path + fallback when Gemini fails.
- Accessibility: Axe on all key pages in both languages; keyboard-only walkthrough.
- Performance: Lighthouse CI budgets.
- Kannada rendering checks via screenshots.

**Quality gates (the build is NOT done until all pass):** `lint`, `typecheck`, `build`, unit, integration, RLS, e2e, a11y all green; no `console.error` on key flows; no secrets in repo or client bundle (add a test that greps the built bundle for service-role patterns); no unresolved TODO in P0/P1 code.

Set up GitHub Actions CI running these gates.

---

## 25. PRIORITIES

**P0 (must be complete, polished and tested):** homepage; Kannada+English; guided finder; scheme DB with verified seed; rule-based engine + results; scheme details; document checklist; official links; admin scheme management with verification workflow; auth; RLS; responsive/accessible UI; docs.

**P1 (should be complete):** Gemini assistant with Kannada voice in/out; nearby centers with OSM map; family dashboard; saved schemes; application tracker; PWA/offline basics; analytics + feedback; PDF checklist; share via WhatsApp.

**P2 (roadmap; stub only in docs, do not half-build):** live application status integrations, more languages (Hindi, Marathi, Telugu, Tamil), more districts/states, WhatsApp bot, SMS reminders, document upload with strict privacy controls, offline-first sync, government API integrations, helper/operator multi-family dashboard.

Finish P0 completely before starting P1; finish P1 before touching P2.

---

## 26. EXECUTION STAGES (follow in order)

1. **Analyze & plan:** inspect the repo (if empty, initialize). Produce the docs listed in Section 22 and `TASKS.md`. Present the implementation plan and wait for no approval — proceed unless blocked.
2. **Foundation:** Next.js + TS strict + Tailwind + shadcn/ui, ESLint/Prettier, Husky/lint-staged, i18n, Supabase clients (browser/server/admin separation), env validation (Zod), layouts, design tokens, shared components, CI.
3. **Database & auth:** migrations, RLS, seeds (locations first), auth flows, role system, RLS tests.
4. **Data research & scheme seed:** research official sources, populate verified schemes, document everything in `DATA_SOURCES.md`.
5. **Engine:** implement and test; build rule builder + rule tester in admin.
6. **Frontend P0:** homepage, finder wizard, results, scheme pages, browse/search, checklist, static pages, in both languages.
7. **Admin P0:** scheme management, verification workflow, audit logs.
8. **P1 features:** assistant + voice, centers + map, dashboard/family, saved schemes, tracker, PWA, analytics/feedback.
9. **Hardening:** security review, accessibility pass, performance pass, Kannada review pass, empty/error/loading states audit, full test run, fix all critical and major bugs.
10. **Delivery:** README, docs final, pitch material, demo data, seed a demo-ready database, record screenshot set, and produce the final report.

**After each stage:** run the quality gates and browser-verify the work, then update `PROGRESS_REPORT.md`.

---

## 27. COMMON-SENSE RULES

- Reusable components, no giant files, clear separation: UI → hooks → services → engine/data access.
- No eligibility logic in components; all rules come from the DB.
- Handle all failure modes visibly (network down, Supabase error, Gemini error, geolocation denied, speech API unsupported).
- Use real database operations, not in-memory fakes, outside tests.
- Avoid unnecessary dependencies; pin versions; justify each addition in `ARCHITECTURE.md`.
- Keep the codebase readable by a new student contributor: meaningful names, short functions, comments on non-obvious logic.
- Use feature flags for P1/P2 items that aren't ready, so unfinished features never appear to users.
- Never present unverified information as verified. Never use government emblems or imply official endorsement.

---

## 28. FINAL DELIVERABLES

A complete repository containing: the responsive bilingual website; guest + registered flows; family profiles; verified scheme database and seeds; eligibility engine with tests; results and scheme pages; document checklists with print/PDF; Gemini assistant with voice; OSM map with verified centers; user dashboard; admin dashboard with verification workflow and audit logs; PWA basics; migrations; `.env.example`; CI; automated tests; full `docs/` folder; README; TASKS; CHANGELOG; pitch material and demo data; deployment instructions.

### Final report (must be written to `FINAL_REPORT.md`)
1. Features completed (each with proof: test name or screenshot).
2. Features partially done or not done, and why.
3. Known limitations and unverified data (listed honestly).
4. Items needing human action (API keys, Kannada native review, legal review, official data confirmation, center verification).
5. Setup commands from a clean machine to a running app.
6. Required environment variables.
7. Test results (counts, coverage, Lighthouse scores).
8. Deployment steps for Vercel + Supabase.
9. Recommended next steps and 30/60/90-day roadmap.

---

## FINAL INSTRUCTION

Build GramSahayak as a genuinely useful public-service product that a rural family in Belagavi can trust, understand in their own language, and act on the same day. Accuracy, simplicity, accessibility, privacy and polish matter more than the number of features.

**Start now:** inspect the repository, write the documentation and plan (Section 22 and `TASKS.md`), then proceed through the stages in Section 26 without stopping until the quality gates in Section 24 pass. Report progress at the end of every stage.