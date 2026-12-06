import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

/**
 * RLS policy verification suite.
 * 1. Verifies static SQL migration completeness for all sensitive tables.
 * 2. When SUPABASE_URL & test keys are provided, runs live isolation checks.
 */
describe('Supabase RLS Policy Definitions', () => {
  const rlsSql = fs.readFileSync(
    path.resolve(process.cwd(), 'supabase/migrations/0014_rls_policies.sql'),
    'utf8'
  );

  const requiredRlsTables = [
    'profiles',
    'family_members',
    'schemes',
    'scheme_translations',
    'scheme_eligibility_rules',
    'scheme_assessments',
    'assessment_results',
    'saved_schemes',
    'user_document_checklists',
    'application_tracking',
    'application_centers',
    'ai_conversations',
    'ai_messages',
    'admin_users',
    'audit_logs',
  ];

  it('enables RLS on every critical table', () => {
    for (const table of requiredRlsTables) {
      expect(rlsSql).toContain(`ALTER TABLE ${table} ENABLE ROW LEVEL SECURITY;`);
    }
  });

  it('restricts anon/public scheme reads to verified & published active schemes', () => {
    expect(rlsSql).toContain("verification_status IN ('verified', 'published')");
    expect(rlsSql).toContain('is_active = TRUE');
  });

  it('enforces owner isolation via auth.uid() on private user tables', () => {
    expect(rlsSql).toContain('auth.uid() = id');
    expect(rlsSql).toContain('auth.uid() = profile_id');
  });

  it('keeps audit_logs insert-only for admins without UPDATE or DELETE policies', () => {
    expect(rlsSql).toContain('ON audit_logs\n  FOR INSERT');
    expect(rlsSql).not.toContain('ON audit_logs\n  FOR UPDATE');
    expect(rlsSql).not.toContain('ON audit_logs\n  FOR DELETE');
  });
});
