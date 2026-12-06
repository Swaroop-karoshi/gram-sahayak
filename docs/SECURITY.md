# Security & Privacy — GramSahayak

## 1. Threat Model & Mitigations
| Threat | Mitigation |
| :--- | :--- |
| **Unauthorized cross-user data access** | Strict Supabase RLS policies on `profiles`, `family_members`, `scheme_assessments`, `saved_schemes`, `user_document_checklists`, `application_tracking`, `reminders`, `ai_conversations`. |
| **Privilege escalation to Admin** | Admin roles stored in `admin_users` table checked server-side and in RLS functions (never in client-editable JWT metadata). |
| **Unverified government data shown to citizens** | Public queries and RLS restrict `anon` to `verification_status IN ('verified', 'published')` and `is_active = true`. |
| **LLM prompt injection / data leakage** | User input and retrieved DB text wrapped as data; system prompt forbids inventing schemes or asking for Aadhaar/OTP/bank details; zero PII sent to Gemini. |
| **XSS / CSRF / Clickjacking** | Strict CSP, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, Zod validation, sanitized text rendering. |
| **Secret exposure** | `SUPABASE_SERVICE_ROLE_KEY` and `GEMINI_API_KEY` never prefixed with `NEXT_PUBLIC_`; CI bundle scan greps `.next/` for service-role patterns. |
| **Abuse / DDoS on AI & public APIs** | Sliding-window rate limiting on `/api/ai/chat`, `/api/eligibility/evaluate`, and `/api/centers/report`. |

## 2. Privacy by Design
- Guest mode keeps finder inputs and results in browser `localStorage` only.
- No Aadhaar numbers, bank accounts, or OTPs are ever collected or stored.
- Users can export all their data (`/api/me/export`) or permanently delete their account (`/api/me/delete`).
