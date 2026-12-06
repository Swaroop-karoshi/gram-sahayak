# Setup Required From Human

This project runs out-of-the-box in **Local / Demo Mode** (using verified local seed data and graceful AI fallbacks) so you can test the UI, eligibility engine, checklists, and maps immediately.

To enable full production persistence, authentication, and live Gemini AI responses, a human operator needs to supply the following credentials in `.env.local`:

## 1. Supabase Project (Database, Auth, RLS)
1. Go to [supabase.com](https://supabase.com) and create a new project (recommended region: **Mumbai `ap-south-1`**).
2. In **Project Settings → API**, copy:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (keep secret, never expose to browser)
3. Apply migrations in `supabase/migrations/` (`0001` through `0014`) using Supabase CLI (`npx supabase db push`) or the Supabase SQL Editor.
4. Run the seed files in `supabase/seed/` (`01` through `05`).
5. Set `BOOTSTRAP_ADMIN_EMAIL` in `.env.local` and run `npx tsx scripts/bootstrap-admin.ts` to create the first `super_admin`.

## 2. Google Gemini API (AI Assistant)
1. Go to [aistudio.google.com](https://aistudio.google.com) and create an API key.
2. Add to `.env.local`:
   - `GEMINI_API_KEY=your-key-here`
   - `GEMINI_MODEL=gemini-2.5-flash`

## 3. Optional: Local Supabase CLI
If you want to run Supabase locally via Docker:
1. Install Docker Desktop.
2. Run `npx supabase start` in the project root.
