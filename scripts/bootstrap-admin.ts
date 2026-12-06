/**
 * One-time bootstrap script to grant super_admin role to BOOTSTRAP_ADMIN_EMAIL.
 * Usage: npx tsx scripts/bootstrap-admin.ts
 * Never hardcode credentials or default passwords.
 */
import { createClient } from '@supabase/supabase-js';

async function main() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const adminEmail = process.env.BOOTSTRAP_ADMIN_EMAIL;

  if (!url || !serviceRoleKey || !adminEmail) {
    console.error(
      'Missing NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, or BOOTSTRAP_ADMIN_EMAIL'
    );
    process.exit(1);
  }

  const supabase = createClient(url, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  const { data: usersData, error: listErr } = await supabase.auth.admin.listUsers();
  if (listErr) {
    console.error('Failed to list users:', listErr.message);
    process.exit(1);
  }

  const user = usersData.users.find((u) => u.email?.toLowerCase() === adminEmail.toLowerCase());
  if (!user) {
    console.error(`No auth user found with email ${adminEmail}. Register first, then run again.`);
    process.exit(1);
  }

  const { error: upsertErr } = await supabase.from('admin_users').upsert({
    user_id: user.id,
    email: adminEmail,
    role: 'super_admin',
    is_active: true,
  });

  if (upsertErr) {
    console.error('Failed to upsert admin_users:', upsertErr.message);
    process.exit(1);
  }

  console.log(`Bootstrapped super_admin for ${adminEmail} (${user.id})`);
}

main();
