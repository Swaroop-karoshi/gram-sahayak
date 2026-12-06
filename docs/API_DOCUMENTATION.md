# API Documentation — GramSahayak

All Next.js Route Handlers under `src/app/api/**` return a consistent JSON envelope:

```json
{
  "success": true,
  "data": {},
  "error": null,
  "meta": { "page": 1, "pageSize": 20, "total": 12 }
}
```

On error:
```json
{
  "success": false,
  "data": null,
  "error": { "code": "VALIDATION_ERROR", "message": "Invalid input" },
  "meta": null
}
```

## Endpoints

### Public & Citizen Endpoints
| Method | Path | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/schemes` | Public | List published+verified schemes (filter by category, search, locale) |
| `GET` | `/api/schemes/[id]` | Public | Full verified scheme details, rules summary, documents, sources |
| `GET` | `/api/schemes/categories` | Public | List scheme categories |
| `POST` | `/api/eligibility/evaluate` | Public/Auth | Run deterministic eligibility engine on profile/household |
| `GET` | `/api/eligibility/history` | Auth | Fetch user's saved assessments |
| `GET` | `/api/centers` | Public | List verified centers (filter by taluk, type, service, lat/lng) |
| `POST` | `/api/centers/report` | Public/Auth | Submit correction or suggest new center (enters verification queue) |
| `POST` | `/api/ai/chat` | Public/Auth | Grounded Gemini assistant with structured JSON output |
| `POST` | `/api/feedback` | Public/Auth | Submit helpfulness feedback (👍/👎 + optional comment) |

### Authenticated User Endpoints
| Method | Path | Auth | Description |
| :--- | :--- | :--- | :--- |
| `GET/PATCH` | `/api/auth/profile` | Auth | Read/update user profile & language preference |
| `GET/POST` | `/api/family` | Auth | List/create family members |
| `PATCH/DELETE` | `/api/family/[id]` | Auth | Update/delete a family member |
| `GET/POST` | `/api/documents/checklist` | Auth | Read/update document checklist statuses |
| `GET/POST/DELETE` | `/api/saved-schemes` | Auth | Manage saved schemes |
| `GET/POST` | `/api/applications` | Auth | List/create manual application tracker items |
| `PATCH/DELETE` | `/api/applications/[id]` | Auth | Update/delete tracker item |
| `GET/POST` | `/api/reminders` | Auth | List/create user reminders |
| `GET` | `/api/me/export` | Auth | Export all user data as JSON |
| `DELETE` | `/api/me/delete` | Auth | Hard delete user account and all personal data |

### Admin Endpoints (Role-Protected + RLS)
| Method | Path | Roles | Description |
| :--- | :--- | :--- | :--- |
| `GET/POST` | `/api/admin/schemes` | `super_admin`, `content_editor`, `verifier`, `viewer` | List/create schemes |
| `GET/PATCH/DELETE` | `/api/admin/schemes/[id]` | Role-gated | Update/archive scheme |
| `POST` | `/api/admin/rules` | `super_admin`, `content_editor` | Create/update eligibility rules |
| `POST` | `/api/admin/verification` | `super_admin`, `verifier` | Verify/publish or return scheme/center |
| `GET/POST` | `/api/admin/centers` | `super_admin`, `center_manager`, `verifier` | Manage centers & CSV import |
| `GET/PATCH` | `/api/admin/users` | `super_admin` | Manage admin roles |
| `GET` | `/api/admin/audit` | `super_admin`, `verifier` | Query immutable audit logs |
