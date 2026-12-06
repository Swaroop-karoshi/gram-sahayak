# Product Requirements Document (PRD) — GramSahayak (ಗ್ರಾಮ ಸಹಾಯಕ್)

**Tagline (EN):** Every eligible family deserves to know its benefits.  
**Tagline (KN):** ಪ್ರತಿ ಅರ್ಹ ಕುಟುಂಬಕ್ಕೂ ತನ್ನ ಸೌಲಭ್ಯಗಳನ್ನು ತಿಳಿಯುವ ಹಕ್ಕಿದೆ.

---

## 1. Problem Statement
Millions of eligible rural families in Belagavi district and across Karnataka miss out on central and state welfare schemes because:
1. They are unaware of schemes they qualify for.
2. Eligibility rules are published in complex bureaucratic English or scattered across multiple portals.
3. They do not know which documents are required or where to obtain them.
4. They do not know which nearby Grama One, CSC, or government office can assist them.

## 2. Vision
A free, Kannada-first, privacy-respecting, AI-assisted public-service platform that enables any rural family—or a local helper—to discover potentially eligible government schemes, understand why, prepare documents, and locate nearby application centers on a low-end Android phone.

## 3. Target Personas

| Persona | Profile | Primary Needs | Key Constraints |
| :--- | :--- | :--- | :--- |
| **1. Ramesh (Belagavi Farmer)** | 42 yrs, Gokak taluk, 2 acres rainfed land, BPL ration card | Know agriculture subsidies, crop insurance, pension/scholarship for kids | Kannada-only, basic Android phone, 3G/4G spotty network |
| **2. Lakshmi (Rural Homemaker)** | 34 yrs, Athani taluk, BPL family, 2 school-going children | Check Gruha Lakshmi, Anna Bhagya, women entrepreneurship schemes | Low digital literacy, prefers voice/audio ("Listen" button) |
| **3. Kiran (College Student)** | 20 yrs, Belagavi city/taluk, OBC/SC/ST/EWS background, pursuing B.Sc | Discover SSP scholarships, Yuva Nidhi, skill schemes | Needs exact document checklist & official portal links |
| **4. Shantamma (68-yr Widow)** | 68 yrs, Khanapur taluk, lives with son's family, no land | Widow/old-age pension (Sandhya Suraksha / IGNOAPS), healthcare | Needs helper mode; daughter-in-law checks on her behalf |
| **5. Manjunath (Grama One Operator)** | 29 yrs, Bailhongal taluk, runs a village service center | Quickly screen visiting villagers without memorizing 15+ rules | Uses "Helping someone else" mode, needs printable/PDF checklists |

## 4. Core User Journeys
1. **Guest Scheme Discovery (P0):** Home → Select Language (KN/EN) → Find Schemes Wizard (adaptive questions, autosaved) → Results (Potentially Eligible / Needs Info / Not Currently Eligible) → Scheme Details → Document Checklist → Print/PDF or Save to Account.
2. **Browse & Search (P0):** Home → Browse Schemes → Filter by Category / Search in EN or KN → Scheme Details → Visit Official Portal.
3. **Document Preparation (P1/P0):** Select one or more schemes → Combined de-duplicated Document Checklist → Mark Available / Not Available / Need Help → Download PDF / Print.
4. **AI Assistant with Voice (P1):** Open Assistant or "Ask GramSahayak" on a scheme → Speak or type in Kannada/English → Receive grounded explanation with official citations and next steps.
5. **Nearby Centers (P1):** Open Centers → Allow location or pick Taluk manually → View OSM map or list → Filter by type (Grama One / CSC) → Get directions or call.
6. **Family Dashboard & Tracker (P1):** Register/Login → Add Family Members → Run household-level matching → Save schemes → Track manual application status & reminders.
7. **Admin Verification Workflow (P0):** Admin Login → Create/Edit Scheme & Rules → Test Rules live → Submit for Verification → Verifier checks official source URL & signs off → Publish.

## 5. Functional Requirements
- **FR-1:** Bilingual UI (Kannada `kn` and English `en`) with persistent switcher and no loss of wizard state.
- **FR-2:** Adaptive multi-step Scheme Finder with Quick Check (3 questions) and Detailed Check, plus "Helping someone else" toggle.
- **FR-3:** Deterministic, rule-based Eligibility Engine (pure TypeScript, zero LLM decisions) with condition-by-condition explanations and "Verification still required" notices.
- **FR-4:** Verified Scheme Directory (10–15 schemes for Belagavi/Karnataka) with official source URLs and `last_verified_at` timestamps.
- **FR-5:** De-duplicated Document Checklist with status tracking, print view, and Kannada-compatible PDF export.
- **FR-6:** Grounded Gemini AI Assistant (server-side only, structured JSON, prompt-injection defense, no PII sent to LLM, voice in/out).
- **FR-7:** OpenStreetMap + Leaflet Application Centers directory with Taluk/Village fallback and user correction reports.
- **FR-8:** Role-based Admin Panel (`super_admin`, `content_editor`, `verifier`, `center_manager`, `viewer`) with rule builder, rule tester, verification queue, and immutable audit logs.

## 6. Non-Functional Requirements
- **NFR-1 (Performance):** Mobile Lighthouse Performance ≥ 85, Accessibility ≥ 95, Best Practices ≥ 90, SEO ≥ 90.
- **NFR-2 (Accessibility):** WCAG 2.1 AA, ≥ 48px touch targets, ≥ 16px base font, Noto Sans Kannada, Web Speech API "Listen" button, no color-only status.
- **NFR-3 (Security & Privacy):** Supabase RLS on all user/admin tables, no Aadhaar/OTP/bank storage, CSP & security headers, rate limiting, secret scanning.
- **NFR-4 (Offline/PWA):** Installable PWA, cached app shell & viewed schemes, offline banner, autosaved wizard drafts.
- **NFR-5 (Honesty):** Never fabricate government data; unverified records marked `needs_verification`; clear "Not a government website" disclaimer.

## 7. Scope & Prioritization
- **P0 (MVP Core):** Bilingual EN/KN, Homepage, Guided Finder, Deterministic Engine, Results, Browse/Search, Scheme Details, Document Checklist, Admin Scheme/Rules/Verification/Audit, Auth, RLS, Core Docs.
- **P1 (Complete Product):** Gemini AI Assistant + Voice, OSM Centers Map, Family Dashboard & Household Matching, Saved Schemes, Manual Application Tracker, Reminders, PWA/Offline, Analytics & Feedback, PDF Export, WhatsApp Share.
- **P2 (Roadmap Only):** Live gov API status, Hindi/Marathi/Telugu/Tamil, multi-district expansion, WhatsApp bot, SMS reminders.

## 8. Success Metrics & Acceptance Criteria
- All P0 & P1 flows functional in both EN and KN on desktop and 360px mobile.
- Unit test coverage ≥ 90% on `src/engine/`.
- Key parity check passes (`kn.json` matches `en.json` 100%).
- Zero `console.error` on primary user journeys; Axe accessibility passes on all key routes.
