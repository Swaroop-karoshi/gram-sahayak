-- 04_rules.sql — Seeded eligibility rules for verified schemes
INSERT INTO scheme_eligibility_rules (scheme_id, field, operator, value, rule_type, explanation_en, explanation_kn, source_reference)
SELECT id, 'occupations', 'in', '["farmer"]'::jsonb, 'mandatory', 'Applicant must be engaged in farming.', 'ಅರ್ಜಿದಾರರು ರೈತರಾಗಿರಬೇಕು.', 'https://pmkisan.gov.in'
FROM schemes WHERE slug = 'pm-kisan';

INSERT INTO scheme_eligibility_rules (scheme_id, field, operator, value, rule_type, explanation_en, explanation_kn, source_reference)
SELECT id, 'land_acres', 'gte', '0.025'::jsonb, 'mandatory', 'Family must own cultivable agricultural land.', 'ಕುಟುಂಬವು ಕೃಷಿ ಜಮೀನು ಹೊಂದಿರಬೇಕು.', 'https://pmkisan.gov.in'
FROM schemes WHERE slug = 'pm-kisan';

INSERT INTO scheme_eligibility_rules (scheme_id, field, operator, value, rule_type, explanation_en, explanation_kn, source_reference)
SELECT id, 'gender', 'eq', '"female"'::jsonb, 'mandatory', 'Applicant must be a woman.', 'ಅರ್ಜಿದಾರರು ಮಹಿಳೆಯಾಗಿರಬೇಕು.', 'https://sevasindhugs.karnataka.gov.in'
FROM schemes WHERE slug = 'gruha-lakshmi';

INSERT INTO scheme_eligibility_rules (scheme_id, field, operator, value, rule_type, explanation_en, explanation_kn, source_reference)
SELECT id, 'ration_card', 'in', '["AAY","BPL","PHH","APL"]'::jsonb, 'mandatory', 'Family must hold a valid Karnataka Ration Card.', 'ಕುಟುಂಬವು ಮಾನ್ಯ ಕರ್ನಾಟಕ ಪಡಿತರ ಚೀಟಿ ಹೊಂದಿರಬೇಕು.', 'https://sevasindhugs.karnataka.gov.in'
FROM schemes WHERE slug = 'gruha-lakshmi';

INSERT INTO scheme_eligibility_rules (scheme_id, field, operator, value, rule_type, explanation_en, explanation_kn, source_reference)
SELECT id, 'ration_card', 'in', '["AAY","BPL","PHH"]'::jsonb, 'mandatory', 'Household must hold an AAY, BPL, or PHH ration card.', 'ಕುಟುಂಬವು AAY, BPL ಅಥವಾ PHH ಪಡಿತರ ಚೀಟಿ ಹೊಂದಿರಬೇಕು.', 'https://ahara.karnataka.gov.in'
FROM schemes WHERE slug = 'anna-bhagya';

INSERT INTO scheme_eligibility_rules (scheme_id, field, operator, value, rule_type, explanation_en, explanation_kn, source_reference)
SELECT id, 'age', 'gte', '60'::jsonb, 'mandatory', 'Applicant must be 60 years or older.', 'ಅರ್ಜಿದಾರರಿಗೆ ಕನಿಷ್ಠ 60 ವರ್ಷ ವಯಸ್ಸಾಗಿರಬೇಕು.', 'https://nsap.nic.in'
FROM schemes WHERE slug = 'ignoaps-old-age-pension';
