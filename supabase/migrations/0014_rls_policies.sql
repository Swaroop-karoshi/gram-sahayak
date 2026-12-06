-- 0014_rls_policies.sql
-- Enable RLS on all tables
ALTER TABLE locations ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE family_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE scheme_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE schemes ENABLE ROW LEVEL SECURITY;
ALTER TABLE scheme_translations ENABLE ROW LEVEL SECURITY;
ALTER TABLE scheme_rule_groups ENABLE ROW LEVEL SECURITY;
ALTER TABLE scheme_eligibility_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE documents_master ENABLE ROW LEVEL SECURITY;
ALTER TABLE document_translations ENABLE ROW LEVEL SECURITY;
ALTER TABLE scheme_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE scheme_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE scheme_assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE assessment_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_schemes ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_document_checklists ENABLE ROW LEVEL SECURITY;
ALTER TABLE application_tracking ENABLE ROW LEVEL SECURITY;
ALTER TABLE application_centers ENABLE ROW LEVEL SECURITY;
ALTER TABLE center_services ENABLE ROW LEVEL SECURITY;
ALTER TABLE center_reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE reminders ENABLE ROW LEVEL SECURITY;
ALTER TABLE consents ENABLE ROW LEVEL SECURITY;
ALTER TABLE feedback ENABLE ROW LEVEL SECURITY;
ALTER TABLE analytics_events ENABLE ROW LEVEL SECURITY;

-- Public read-only for locations, categories, documents
CREATE POLICY "Public read locations" ON locations FOR SELECT USING (is_active = TRUE);
CREATE POLICY "Public read categories" ON scheme_categories FOR SELECT USING (TRUE);
CREATE POLICY "Public read documents" ON documents_master FOR SELECT USING (TRUE);
CREATE POLICY "Public read doc translations" ON document_translations FOR SELECT USING (TRUE);

-- Public can ONLY read published + verified schemes and their related records
CREATE POLICY "Public read published schemes" ON schemes
  FOR SELECT USING (
    is_active = TRUE AND verification_status IN ('verified', 'published')
  );

CREATE POLICY "Public read published scheme translations" ON scheme_translations
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM schemes s
      WHERE s.id = scheme_translations.scheme_id
        AND s.is_active = TRUE
        AND s.verification_status IN ('verified', 'published')
    )
  );

CREATE POLICY "Public read published scheme rule groups" ON scheme_rule_groups
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM schemes s
      WHERE s.id = scheme_rule_groups.scheme_id
        AND s.is_active = TRUE
        AND s.verification_status IN ('verified', 'published')
    )
  );

CREATE POLICY "Public read published scheme rules" ON scheme_eligibility_rules
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM schemes s
      WHERE s.id = scheme_eligibility_rules.scheme_id
        AND s.is_active = TRUE
        AND s.verification_status IN ('verified', 'published')
    )
  );

CREATE POLICY "Public read published scheme docs" ON scheme_documents
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM schemes s
      WHERE s.id = scheme_documents.scheme_id
        AND s.is_active = TRUE
        AND s.verification_status IN ('verified', 'published')
    )
  );

CREATE POLICY "Public read published scheme sources" ON scheme_sources
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM schemes s
      WHERE s.id = scheme_sources.scheme_id
        AND s.is_active = TRUE
        AND s.verification_status IN ('verified', 'published')
    )
  );

-- Centers: public reads verified/published active centers
CREATE POLICY "Public read verified centers" ON application_centers
  FOR SELECT USING (
    is_active = TRUE AND verification_status IN ('verified', 'published')
  );

CREATE POLICY "Public read center services" ON center_services
  FOR SELECT USING (is_verified = TRUE);

CREATE POLICY "Anyone can submit center report" ON center_reports
  FOR INSERT WITH CHECK (TRUE);

CREATE POLICY "Anyone can submit feedback" ON feedback
  FOR INSERT WITH CHECK (TRUE);

CREATE POLICY "Anyone can insert anonymous analytics" ON analytics_events
  FOR INSERT WITH CHECK (TRUE);

-- User-owned private tables (strict owner isolation)
CREATE POLICY "Users manage own profile" ON profiles
  FOR ALL USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

CREATE POLICY "Users manage own family" ON family_members
  FOR ALL USING (auth.uid() = profile_id) WITH CHECK (auth.uid() = profile_id);

CREATE POLICY "Users manage own assessments" ON scheme_assessments
  FOR ALL USING (auth.uid() = profile_id) WITH CHECK (auth.uid() = profile_id);

CREATE POLICY "Users read own assessment results" ON assessment_results
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM scheme_assessments sa
      WHERE sa.id = assessment_results.assessment_id
        AND sa.profile_id = auth.uid()
    )
  );

CREATE POLICY "Users manage own saved schemes" ON saved_schemes
  FOR ALL USING (auth.uid() = profile_id) WITH CHECK (auth.uid() = profile_id);

CREATE POLICY "Users manage own checklists" ON user_document_checklists
  FOR ALL USING (auth.uid() = profile_id) WITH CHECK (auth.uid() = profile_id);

CREATE POLICY "Users manage own tracking" ON application_tracking
  FOR ALL USING (auth.uid() = profile_id) WITH CHECK (auth.uid() = profile_id);

CREATE POLICY "Users manage own reminders" ON reminders
  FOR ALL USING (auth.uid() = profile_id) WITH CHECK (auth.uid() = profile_id);

CREATE POLICY "Users manage own consents" ON consents
  FOR ALL USING (auth.uid() = profile_id) WITH CHECK (auth.uid() = profile_id);

CREATE POLICY "Users manage own ai conversations" ON ai_conversations
  FOR ALL USING (auth.uid() = profile_id) WITH CHECK (auth.uid() = profile_id);

CREATE POLICY "Users manage own ai messages" ON ai_messages
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM ai_conversations c
      WHERE c.id = ai_messages.conversation_id
        AND c.profile_id = auth.uid()
    )
  );

-- Admin policies
CREATE POLICY "Admins read all schemes" ON schemes
  FOR SELECT USING (is_admin_with_role(ARRAY['super_admin','content_editor','verifier','viewer']::admin_role_enum[]));

CREATE POLICY "Editors write schemes" ON schemes
  FOR INSERT WITH CHECK (is_admin_with_role(ARRAY['super_admin','content_editor']::admin_role_enum[]));

CREATE POLICY "Editors update schemes" ON schemes
  FOR UPDATE USING (is_admin_with_role(ARRAY['super_admin','content_editor','verifier']::admin_role_enum[]));

CREATE POLICY "Admin manage translations" ON scheme_translations
  FOR ALL USING (is_admin_with_role(ARRAY['super_admin','content_editor','verifier']::admin_role_enum[]));

CREATE POLICY "Admin manage rules" ON scheme_eligibility_rules
  FOR ALL USING (is_admin_with_role(ARRAY['super_admin','content_editor','verifier']::admin_role_enum[]));

CREATE POLICY "Admin manage centers" ON application_centers
  FOR ALL USING (is_admin_with_role(ARRAY['super_admin','center_manager','verifier']::admin_role_enum[]));

CREATE POLICY "Admin read admin_users" ON admin_users
  FOR SELECT USING (is_admin_with_role(ARRAY['super_admin','verifier','viewer']::admin_role_enum[]));

CREATE POLICY "Super admin manage admin_users" ON admin_users
  FOR ALL USING (is_admin_with_role(ARRAY['super_admin']::admin_role_enum[]));

CREATE POLICY "Admin insert audit_logs" ON audit_logs
  FOR INSERT WITH CHECK (is_admin_with_role(ARRAY['super_admin','content_editor','verifier','center_manager']::admin_role_enum[]));

CREATE POLICY "Admin read audit_logs" ON audit_logs
  FOR SELECT USING (is_admin_with_role(ARRAY['super_admin','verifier']::admin_role_enum[]));

CREATE POLICY "Admin manage ai_settings" ON ai_settings
  FOR ALL USING (is_admin_with_role(ARRAY['super_admin']::admin_role_enum[]));
