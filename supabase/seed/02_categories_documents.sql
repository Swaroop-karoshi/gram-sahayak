-- 02_categories_documents.sql
INSERT INTO scheme_categories (slug, name_en, name_kn, icon_name, sort_order) VALUES
  ('agriculture', 'Farmers & Agriculture', 'ರೈತರು ಮತ್ತು ಕೃಷಿ', 'Sprout', 1),
  ('women', 'Women & Empowerment', 'ಮಹಿಳೆಯರು ಮತ್ತು ಸಬಲೀಕರಣ', 'HeartHandshake', 2),
  ('students', 'Students & Scholarships', 'ವಿದ್ಯಾರ್ಥಿಗಳು ಮತ್ತು ವಿದ್ಯಾರ್ಥಿವೇತನ', 'GraduationCap', 3),
  ('seniors', 'Senior Citizens & Pensions', 'ಹಿರಿಯ ನಾಗರಿಕರು ಮತ್ತು ಪಿಂಚಣಿ', 'UserCheck', 4),
  ('employment', 'Employment & Youth', 'ಉದ್ಯೋಗ ಮತ್ತು ಯುವಜನತೆ', 'Briefcase', 5),
  ('food', 'Food & Ration', 'ಆಹಾರ ಮತ್ತು ಪಡಿತರ', 'Wheat', 6),
  ('healthcare', 'Healthcare', 'ಆರೋಗ್ಯ ಸೇವೆ', 'HeartPulse', 7),
  ('housing', 'Rural Housing', 'ಗ್ರಾಮೀಣ ವಸತಿ', 'Home', 8),
  ('financial', 'Financial Assistance', 'ಆರ್ಥಿಕ ನೆರವು', 'Landmark', 9)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO documents_master (code) VALUES
  ('aadhaar'),
  ('ration_card'),
  ('bank_passbook'),
  ('rtc_pahani'),
  ('income_certificate'),
  ('caste_certificate'),
  ('education_marksheet'),
  ('age_proof'),
  ('passport_photo'),
  ('job_card_or_residence')
ON CONFLICT (code) DO NOTHING;

INSERT INTO document_translations (document_id, locale, name, description, where_to_obtain, kn_review_status)
SELECT id, 'en', 'Aadhaar Card', 'Government-issued 12-digit identity card linked with mobile number.', 'Nearest Aadhaar Seva Kendra / Post Office / Bank', 'approved'
FROM documents_master WHERE code = 'aadhaar'
ON CONFLICT (document_id, locale) DO NOTHING;

INSERT INTO document_translations (document_id, locale, name, description, where_to_obtain, kn_review_status)
SELECT id, 'kn', 'ಆಧಾರ್ ಕಾರ್ಡ್', 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆಗೆ ಲಿಂಕ್ ಆಗಿರುವ 12-ಅಂಕಿಯ ಗುರುತಿನ ಚೀಟಿ.', 'ಹತ್ತಿರದ ಆಧಾರ್ ಸೇವಾ ಕೇಂದ್ರ / ಅಂಚೆ ಕಚೇರಿ / ಬ್ಯಾಂಕ್', 'needs_review'
FROM documents_master WHERE code = 'aadhaar'
ON CONFLICT (document_id, locale) DO NOTHING;

INSERT INTO document_translations (document_id, locale, name, description, where_to_obtain, kn_review_status)
SELECT id, 'en', 'Ration Card (BPL / AAY / PHH / APL)', 'Family food & civil supplies card showing household members and head of family.', 'Ahara Portal / Nadakacheri / Grama One', 'approved'
FROM documents_master WHERE code = 'ration_card'
ON CONFLICT (document_id, locale) DO NOTHING;

INSERT INTO document_translations (document_id, locale, name, description, where_to_obtain, kn_review_status)
SELECT id, 'kn', 'ಪಡಿತರ ಚೀಟಿ (BPL / AAY / PHH / APL)', 'ಕುಟುಂಬದ ಸದಸ್ಯರು ಮತ್ತು ಮುಖ್ಯಸ್ಥರ ವಿವರ ಇರುವ ಪಡಿತರ ಚೀಟಿ.', 'ಆಹಾರ ಇಲಾಖೆ ಪೋರ್ಟಲ್ / ನಾಡಕಚೇರಿ / ಗ್ರಾಮ ಒನ್', 'needs_review'
FROM documents_master WHERE code = 'ration_card'
ON CONFLICT (document_id, locale) DO NOTHING;

INSERT INTO document_translations (document_id, locale, name, description, where_to_obtain, kn_review_status)
SELECT id, 'en', 'Bank Passbook (Aadhaar-seeded)', 'Active bank account passbook with Aadhaar NPCI seeding for DBT.', 'Your Bank Branch', 'approved'
FROM documents_master WHERE code = 'bank_passbook'
ON CONFLICT (document_id, locale) DO NOTHING;

INSERT INTO document_translations (document_id, locale, name, description, where_to_obtain, kn_review_status)
SELECT id, 'kn', 'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್ (ಆಧಾರ್ ಲಿಂಕ್)', 'ಡಿಬಿಟಿ (DBT) ಹಣ ಪಡೆಯಲು ಆಧಾರ್ ಲಿಂಕ್ ಆಗಿರುವ ಬ್ಯಾಂಕ್ ಖಾತೆ.', 'ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಶಾಖೆ', 'needs_review'
FROM documents_master WHERE code = 'bank_passbook'
ON CONFLICT (document_id, locale) DO NOTHING;

INSERT INTO document_translations (document_id, locale, name, description, where_to_obtain, kn_review_status)
SELECT id, 'en', 'RTC / Pahani (Land Record)', 'Record of Rights, Tenancy and Crops showing agricultural land ownership.', 'Bhoomi Portal (landrecords.karnataka.gov.in) / Nadakacheri / Grama One', 'approved'
FROM documents_master WHERE code = 'rtc_pahani'
ON CONFLICT (document_id, locale) DO NOTHING;

INSERT INTO document_translations (document_id, locale, name, description, where_to_obtain, kn_review_status)
SELECT id, 'kn', 'ಪಹಣಿ / RTC (ಭೂ ದಾಖಲೆ)', 'ಕೃಷಿ ಜಮೀನಿನ ಮಾಲೀಕತ್ವವನ್ನು ತೋರಿಸುವ ಭೂಮಿ ದಾಖಲೆ.', 'ಭೂಮಿ ಪೋರ್ಟಲ್ / ನಾಡಕಚೇರಿ / ಗ್ರಾಮ ಒನ್', 'needs_review'
FROM documents_master WHERE code = 'rtc_pahani'
ON CONFLICT (document_id, locale) DO NOTHING;

INSERT INTO document_translations (document_id, locale, name, description, where_to_obtain, kn_review_status)
SELECT id, 'en', 'Income Certificate', 'Official annual family income certificate issued by Revenue Department.', 'Nadakacheri / Seva Sindhu / Grama One', 'approved'
FROM documents_master WHERE code = 'income_certificate'
ON CONFLICT (document_id, locale) DO NOTHING;

INSERT INTO document_translations (document_id, locale, name, description, where_to_obtain, kn_review_status)
SELECT id, 'kn', 'ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ', 'ಕಂದಾಯ ಇಲಾಖೆಯಿಂದ ನೀಡಲಾಗುವ ಕುಟುಂಬದ ವಾರ್ಷಿಕ ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ.', 'ನಾಡಕಚೇರಿ / ಸೇವಾ ಸಿಂಧು / ಗ್ರಾಮ ಒನ್', 'needs_review'
FROM documents_master WHERE code = 'income_certificate'
ON CONFLICT (document_id, locale) DO NOTHING;

INSERT INTO document_translations (document_id, locale, name, description, where_to_obtain, kn_review_status)
SELECT id, 'en', 'Caste Certificate', 'Official SC/ST/OBC category certificate (if applicable).', 'Nadakacheri / Seva Sindhu / Grama One', 'approved'
FROM documents_master WHERE code = 'caste_certificate'
ON CONFLICT (document_id, locale) DO NOTHING;

INSERT INTO document_translations (document_id, locale, name, description, where_to_obtain, kn_review_status)
SELECT id, 'kn', 'ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ', 'ಅನ್ವಯವಾಗುವಲ್ಲಿ SC/ST/OBC ವರ್ಗದ ಪ್ರಮಾಣಪತ್ರ.', 'ನಾಡಕಚೇರಿ / ಸೇವಾ ಸಿಂಧು / ಗ್ರಾಮ ಒನ್', 'needs_review'
FROM documents_master WHERE code = 'caste_certificate'
ON CONFLICT (document_id, locale) DO NOTHING;

INSERT INTO document_translations (document_id, locale, name, description, where_to_obtain, kn_review_status)
SELECT id, 'en', 'Academic Marksheets & Bonafide', 'Previous qualifying exam marks card and current institution enrollment proof.', 'Your School / College / University', 'approved'
FROM documents_master WHERE code = 'education_marksheet'
ON CONFLICT (document_id, locale) DO NOTHING;

INSERT INTO document_translations (document_id, locale, name, description, where_to_obtain, kn_review_status)
SELECT id, 'kn', 'ಅಂಕಪಟ್ಟಿ ಮತ್ತು ವ್ಯಾಸಂಗ ಪ್ರಮಾಣಪತ್ರ', 'ಹಿಂದಿನ ಪರೀಕ್ಷೆಯ ಅಂಕಪಟ್ಟಿ ಮತ್ತು ಪ್ರಸ್ತುತ ಕಾಲೇಜು ದಾಖಲಾತಿ ಪತ್ರ.', 'ನಿಮ್ಮ ಶಾಲೆ / ಕಾಲೇಜು', 'needs_review'
FROM documents_master WHERE code = 'education_marksheet'
ON CONFLICT (document_id, locale) DO NOTHING;
