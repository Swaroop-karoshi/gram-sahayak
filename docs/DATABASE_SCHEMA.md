# Database Schema — GramSahayak

## 1. Design Principles
- PostgreSQL via Supabase with UUID primary keys, foreign keys, check constraints, and enums.
- `created_at` and `updated_at` managed via triggers.
- Trigram (`pg_trgm`) and full-text search indexes on scheme names and descriptions.
- Strict Row Level Security (RLS) on every table.
- `admin_users` table (not client-editable JWT claims) is the source of truth for admin roles.

## 2. Entity-Relationship Diagram

```mermaid
erDiagram
    LOCATIONS ||--o{ PROFILES : "resides_in"
    LOCATIONS ||--o{ APPLICATION_CENTERS : "located_in"
    PROFILES ||--o{ FAMILY_MEMBERS : "has"
    PROFILES ||--o{ SCHEME_ASSESSMENTS : "runs"
    PROFILES ||--o{ SAVED_SCHEMES : "saves"
    PROFILES ||--o{ USER_DOCUMENT_CHECKLISTS : "tracks"
    PROFILES ||--o{ APPLICATION_TRACKING : "monitors"
    PROFILES ||--o{ REMINDERS : "receives"
    PROFILES ||--o{ AI_CONVERSATIONS : "chats"
    PROFILES ||--o{ CONSENTS : "grants"
    PROFILES ||--o| ADMIN_USERS : "may_be"

    SCHEME_CATEGORIES ||--o{ SCHEMES : "categorizes"
    SCHEMES ||--o{ SCHEME_TRANSLATIONS : "translated_in"
    SCHEMES ||--o{ SCHEME_RULE_GROUPS : "has_groups"
    SCHEMES ||--o{ SCHEME_ELIGIBILITY_RULES : "has_rules"
    SCHEME_RULE_GROUPS ||--o{ SCHEME_ELIGIBILITY_RULES : "contains"
    SCHEMES ||--o{ SCHEME_DOCUMENTS : "requires"
    DOCUMENTS_MASTER ||--o{ SCHEME_DOCUMENTS : "referenced_by"
    DOCUMENTS_MASTER ||--o{ DOCUMENT_TRANSLATIONS : "translated_in"
    SCHEMES ||--o{ SCHEME_SOURCES : "cited_by"

    SCHEME_ASSESSMENTS ||--o{ ASSESSMENT_RESULTS : "produces"
    SCHEMES ||--o{ ASSESSMENT_RESULTS : "evaluated_in"
    SCHEMES ||--o{ SAVED_SCHEMES : "saved_as"
    SCHEMES ||--o{ APPLICATION_TRACKING : "tracked_in"

    APPLICATION_CENTERS ||--o{ CENTER_SERVICES : "offers"
    SCHEMES ||--o{ CENTER_SERVICES : "supported_at"
    APPLICATION_CENTERS ||--o{ CENTER_REPORTS : "reported_via"

    AI_CONVERSATIONS ||--o{ AI_MESSAGES : "contains"
```

## 3. Core Tables Summary
1. `locations`: Hierarchical state → district → taluk → village + PIN codes.
2. `profiles`: User preferences, locale, location_id, helper mode flag.
3. `family_members`: Household members (relationship, age, gender, occupation, education, disability, income).
4. `scheme_categories`: Categories (Agriculture, Women, Students, Senior Citizens, Employment, Housing, Healthcare, Financial Assistance, Rural Development).
5. `schemes`: Core scheme metadata, `verification_status` (`draft`, `pending_verification`, `verified`, `published`, `needs_update`, `archived`), `last_verified_at`, `verified_by`, `official_url`, `benefit_summary`.
6. `scheme_translations`: `en` and `kn` titles, short/detailed descriptions, benefits, how-to-apply steps, `kn_review_status`.
7. `scheme_rule_groups` & `scheme_eligibility_rules`: Structured `all_of`/`any_of` groups and JSONB-valued conditions (`field`, `operator`, `value`, `rule_type`, `explanation_en`, `explanation_kn`).
8. `documents_master`, `document_translations`, `scheme_documents`: Canonical documents (Aadhaar, RTC/Pahani, BPL Ration Card, Income Certificate, etc.) and per-scheme requirements.
9. `scheme_sources`: Official URLs, department names, checked dates.
10. `scheme_assessments` & `assessment_results`: Reproducible snapshots of user inputs, rule-set version, and per-scheme evaluation results.
11. `saved_schemes`, `user_document_checklists`, `application_tracking`, `reminders`: User action & tracking state.
12. `application_centers`, `center_services`, `center_reports`: Verified Grama One / CSC / government offices and user-submitted correction queue.
13. `ai_conversations`, `ai_messages`, `ai_settings`: Consent-gated chat history and versioned system prompts.
14. `admin_users` & `audit_logs`: Role-based access (`super_admin`, `content_editor`, `verifier`, `center_manager`, `viewer`) and immutable insert-only audit trail.
15. `consents` & `feedback`: Privacy consent records and citizen helpfulness feedback.
