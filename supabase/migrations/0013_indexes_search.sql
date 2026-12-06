-- 0013_indexes_search.sql
CREATE INDEX idx_locations_district_taluk ON locations(district_name_en, taluk_name_en);
CREATE INDEX idx_schemes_status_active ON schemes(verification_status, is_active);
CREATE INDEX idx_schemes_category ON schemes(category_id);
CREATE INDEX idx_scheme_translations_title_trgm ON scheme_translations USING gin(title gin_trgm_ops);
CREATE INDEX idx_scheme_translations_desc_trgm ON scheme_translations USING gin(short_description gin_trgm_ops);
CREATE INDEX idx_rules_scheme ON scheme_eligibility_rules(scheme_id);
CREATE INDEX idx_centers_taluk_status ON application_centers(district, taluk, verification_status, is_active);
CREATE INDEX idx_assessments_profile ON scheme_assessments(profile_id, created_at DESC);
CREATE INDEX idx_audit_logs_entity ON audit_logs(entity_type, created_at DESC);
