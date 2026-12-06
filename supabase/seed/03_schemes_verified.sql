-- 03_schemes_verified.sql
-- Populated from official sources verified on 2026-12-06 (see docs/DATA_SOURCES.md)
INSERT INTO schemes (slug, category_id, government_level, department_en, department_kn, official_url, benefit_level, max_per_household, is_active, verification_status, last_verified_at)
SELECT 'pm-kisan', id, 'central', 'Ministry of Agriculture & Farmers Welfare', 'ಕೃಷಿ ಮತ್ತು ರೈತ ಕಲ್ಯಾಣ ಸಚಿವಾಲಯ', 'https://pmkisan.gov.in', 'household', 1, TRUE, 'published', '2026-12-06T00:00:00Z'
FROM scheme_categories WHERE slug = 'agriculture'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO schemes (slug, category_id, government_level, department_en, department_kn, official_url, benefit_level, max_per_household, is_active, verification_status, last_verified_at)
SELECT 'pm-fasal-bima-yojana', id, 'joint', 'Ministry of Agriculture & Dept. of Agriculture Karnataka', 'ಕೃಷಿ ಇಲಾಖೆ', 'https://pmfby.gov.in', 'individual', 5, TRUE, 'published', '2026-12-06T00:00:00Z'
FROM scheme_categories WHERE slug = 'agriculture'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO schemes (slug, category_id, government_level, department_en, department_kn, official_url, benefit_level, max_per_household, is_active, verification_status, last_verified_at)
SELECT 'gruha-lakshmi', id, 'state', 'Dept. of Women & Child Development, Karnataka', 'ಮಹಿಳಾ ಮತ್ತು ಮಕ್ಕಳ ಅಭಿವೃದ್ಧಿ ಇಲಾಖೆ', 'https://sevasindhugs.karnataka.gov.in', 'household', 1, TRUE, 'published', '2026-12-06T00:00:00Z'
FROM scheme_categories WHERE slug = 'women'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO schemes (slug, category_id, government_level, department_en, department_kn, official_url, benefit_level, max_per_household, is_active, verification_status, last_verified_at)
SELECT 'anna-bhagya', id, 'state', 'Food, Civil Supplies & Consumer Affairs Dept., Karnataka', 'ಆಹಾರ ಮತ್ತು ನಾಗರಿಕ ಸರಬರಾಜು ಇಲಾಖೆ', 'https://ahara.karnataka.gov.in', 'household', 1, TRUE, 'published', '2026-12-06T00:00:00Z'
FROM scheme_categories WHERE slug = 'food'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO schemes (slug, category_id, government_level, department_en, department_kn, official_url, benefit_level, max_per_household, is_active, verification_status, last_verified_at)
SELECT 'yuva-nidhi', id, 'state', 'Dept. of Skill Development, Karnataka', 'ಕೌಶಲ್ಯಾಭಿವೃದ್ಧಿ ಇಲಾಖೆ', 'https://sevasindhugs.karnataka.gov.in', 'individual', 5, TRUE, 'published', '2026-12-06T00:00:00Z'
FROM scheme_categories WHERE slug = 'employment'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO schemes (slug, category_id, government_level, department_en, department_kn, official_url, benefit_level, max_per_household, is_active, verification_status, last_verified_at)
SELECT 'shakti-scheme', id, 'state', 'Transport Department, Karnataka', 'ಸಾರಿಗೆ ಇಲಾಖೆ, ಕರ್ನಾಟಕ', 'https://sevasindhu.karnataka.gov.in', 'individual', 10, TRUE, 'published', '2026-12-06T00:00:00Z'
FROM scheme_categories WHERE slug = 'women'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO schemes (slug, category_id, government_level, department_en, department_kn, official_url, benefit_level, max_per_household, is_active, verification_status, last_verified_at)
SELECT 'mgnrega', id, 'central', 'Ministry of Rural Development & RDPR Karnataka', 'ಗ್ರಾಮೀಣಾಭಿವೃದ್ಧಿ ಇಲಾಖೆ', 'https://nrega.nic.in', 'household', 1, TRUE, 'published', '2026-12-06T00:00:00Z'
FROM scheme_categories WHERE slug = 'employment'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO schemes (slug, category_id, government_level, department_en, department_kn, official_url, benefit_level, max_per_household, is_active, verification_status, last_verified_at)
SELECT 'ssp-post-matric-scholarship', id, 'state', 'Social Welfare / BCWD / Minorities Dept., Karnataka', 'ಸಮಾಜ ಕಲ್ಯಾಣ / ಹಿಂದುಳಿದ ವರ್ಗಗಳ ಇಲಾಖೆ', 'https://ssp.postmatric.karnataka.gov.in', 'individual', 5, TRUE, 'published', '2026-12-06T00:00:00Z'
FROM scheme_categories WHERE slug = 'students'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO schemes (slug, category_id, government_level, department_en, department_kn, official_url, benefit_level, max_per_household, is_active, verification_status, last_verified_at)
SELECT 'ayushman-bharat-arogya-karnataka', id, 'joint', 'Suvarna Arogya Suraksha Trust, Karnataka', 'ಸುವರ್ಣ ಆರೋಗ್ಯ ಸುರಕ್ಷಾ ಟ್ರಸ್ಟ್', 'https://arogya.karnataka.gov.in', 'household', 1, TRUE, 'published', '2026-12-06T00:00:00Z'
FROM scheme_categories WHERE slug = 'healthcare'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO schemes (slug, category_id, government_level, department_en, department_kn, official_url, benefit_level, max_per_household, is_active, verification_status, last_verified_at)
SELECT 'karnataka-udyogini', id, 'state', 'KSWDC, Karnataka', 'ಕರ್ನಾಟಕ ರಾಜ್ಯ ಮಹಿಳಾ ಅಭಿವೃದ್ಧಿ ನಿಗಮ', 'https://kswdc.karnataka.gov.in', 'individual', 2, TRUE, 'published', '2026-12-06T00:00:00Z'
FROM scheme_categories WHERE slug = 'women'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO schemes (slug, category_id, government_level, department_en, department_kn, official_url, benefit_level, max_per_household, is_active, verification_status, last_verified_at)
SELECT 'ignoaps-old-age-pension', id, 'joint', 'NSAP / Revenue Dept. Karnataka', 'ಕಂದಾಯ ಇಲಾಖೆ, ಕರ್ನಾಟಕ', 'https://nsap.nic.in', 'individual', 4, TRUE, 'published', '2026-12-06T00:00:00Z'
FROM scheme_categories WHERE slug = 'seniors'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO schemes (slug, category_id, government_level, department_en, department_kn, official_url, benefit_level, max_per_household, is_active, verification_status, last_verified_at)
SELECT 'sandhya-suraksha-yojana', id, 'state', 'Directorate of Social Security & Pensions, Karnataka', 'ಸಾಮಾಜಿಕ ಭದ್ರತೆ ಮತ್ತು ಪಿಂಚಣಿ ನಿರ್ದೇಶನಾಲಯ', 'https://sevasindhu.karnataka.gov.in', 'individual', 4, TRUE, 'pending_verification', NULL
FROM scheme_categories WHERE slug = 'seniors'
ON CONFLICT (slug) DO NOTHING;
