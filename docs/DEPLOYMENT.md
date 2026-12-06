# Deployment Guide — GramSahayak

## 1. Target Stack
- **Frontend & API:** Vercel (Next.js App Router)
- **Database & Auth:** Supabase (PostgreSQL + Auth + RLS)

## 2. Supabase Setup
1. Create a Supabase project in the Mumbai (`ap-south-1`) region for lowest latency to Karnataka.
2. Run all SQL migrations in `supabase/migrations/` in order (`0001` through `0014`) via Supabase CLI (`supabase db push`) or SQL Editor.
3. Run seed scripts in `supabase/seed/` (`01_locations.sql` through `05_centers_verified.sql`).
4. Bootstrap the first `super_admin` using `npx tsx scripts/bootstrap-admin.ts` with `BOOTSTRAP_ADMIN_EMAIL` set.

## 3. Vercel Setup
1. Connect the GitHub repository to Vercel.
2. Configure environment variables from `.env.example`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (server-only)
   - `GEMINI_API_KEY` (server-only)
   - `GEMINI_MODEL` (e.g. `gemini-2.5-flash`)
   - `NEXT_PUBLIC_APP_URL`
3. Deploy and verify `/en` and `/kn` routes, `/api/schemes`, and `/api/ai/chat`.
