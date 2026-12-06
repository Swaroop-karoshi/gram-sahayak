-- 05_centers_verified.sql
-- Verified district/taluk public service & administrative locations in Belagavi.
-- Exact building-level Grama One / CSC franchises should be imported via Admin CSV Import with verified coordinates.
INSERT INTO application_centers (
  name_en, name_kn, center_type, address_en, address_kn, district, taluk, pin_code,
  latitude, longitude, working_hours, source_url, verification_status, last_verified_at
) VALUES
  (
    'Belagavi District Collectorate & Seva Kendra',
    'ಬೆಳಗಾವಿ ಜಿಲ್ಲಾಧಿಕಾರಿ ಕಚೇರಿ ಮತ್ತು ಸೇವಾ ಕೇಂದ್ರ',
    'govt_office',
    'DC Office Compound, Court Road, Belagavi',
    'ಜಿಲ್ಲಾಧಿಕಾರಿ ಕಚೇರಿ ಆವರಣ, ಕೋರ್ಟ್ ರೋಡ್, ಬೆಳಗಾವಿ',
    'Belagavi', 'Belagavi', '590001',
    15.8497, 74.4977,
    'Mon-Sat 10:00 AM - 5:30 PM (excl. 2nd/4th Sat & Govt Holidays)',
    'https://belagavi.nic.in',
    'published', '2026-12-06T00:00:00Z'
  ),
  (
    'Gokak Taluk Office (Tahsildar / Nadakacheri)',
    'ಗೋಕಾಕ ತಾಲ್ಲೂಕು ಕಚೇರಿ (ತಹಶೀಲ್ದಾರ್ / ನಾಡಕಚೇರಿ)',
    'govt_office',
    'Mini Vidhana Soudha, Gokak, Belagavi District',
    'ಮಿನಿ ವಿಧಾನ ಸೌಧ, ಗೋಕಾಕ, ಬೆಳಗಾವಿ ಜಿಲ್ಲೆ',
    'Belagavi', 'Gokak', '591307',
    16.1691, 74.8239,
    'Mon-Sat 10:00 AM - 5:30 PM',
    'https://belagavi.nic.in',
    'published', '2026-12-06T00:00:00Z'
  ),
  (
    'Athani Taluk Office (Tahsildar / Nadakacheri)',
    'ಅಥಣಿ ತಾಲ್ಲೂಕು ಕಚೇರಿ (ತಹಶೀಲ್ದಾರ್ / ನಾಡಕಚೇರಿ)',
    'govt_office',
    'Mini Vidhana Soudha, Athani, Belagavi District',
    'ಮಿನಿ ವಿಧಾನ ಸೌಧ, ಅಥಣಿ, ಬೆಳಗಾವಿ ಜಿಲ್ಲೆ',
    'Belagavi', 'Athani', '591304',
    16.7266, 75.0637,
    'Mon-Sat 10:00 AM - 5:30 PM',
    'https://belagavi.nic.in',
    'published', '2026-12-06T00:00:00Z'
  ),
  (
    'Bailhongal Taluk Office (Tahsildar / Nadakacheri)',
    'ಬೈಲಹೊಂಗಲ ತಾಲ್ಲೂಕು ಕಚೇರಿ (ತಹಶೀಲ್ದಾರ್ / ನಾಡಕಚೇರಿ)',
    'govt_office',
    'Mini Vidhana Soudha, Bailhongal, Belagavi District',
    'ಮಿನಿ ವಿಧಾನ ಸೌಧ, ಬೈಲಹೊಂಗಲ, ಬೆಳಗಾವಿ ಜಿಲ್ಲೆ',
    'Belagavi', 'Bailhongal', '591102',
    15.8131, 74.8617,
    'Mon-Sat 10:00 AM - 5:30 PM',
    'https://belagavi.nic.in',
    'published', '2026-12-06T00:00:00Z'
  ),
  (
    'Chikodi Taluk Office (Tahsildar / Nadakacheri)',
    'ಚಿಕ್ಕೋಡಿ ತಾಲ್ಲೂಕು ಕಚೇರಿ (ತಹಶೀಲ್ದಾರ್ / ನಾಡಕಚೇರಿ)',
    'govt_office',
    'Mini Vidhana Soudha, Chikodi, Belagavi District',
    'ಮಿನಿ ವಿಧಾನ ಸೌಧ, ಚಿಕ್ಕೋಡಿ, ಬೆಳಗಾವಿ ಜಿಲ್ಲೆ',
    'Belagavi', 'Chikodi', '591201',
    16.4284, 74.5964,
    'Mon-Sat 10:00 AM - 5:30 PM',
    'https://belagavi.nic.in',
    'published', '2026-12-06T00:00:00Z'
  ),
  (
    'Khanapur Taluk Office (Tahsildar / Nadakacheri)',
    'ಖಾನಾಪುರ ತಾಲ್ಲೂಕು ಕಚೇರಿ (ತಹಶೀಲ್ದಾರ್ / ನಾಡಕಚೇರಿ)',
    'govt_office',
    'Mini Vidhana Soudha, Khanapur, Belagavi District',
    'ಮಿನಿ ವಿಧಾನ ಸೌಧ, ಖಾನಾಪುರ, ಬೆಳಗಾವಿ ಜಿಲ್ಲೆ',
    'Belagavi', 'Khanapur', '591302',
    15.6352, 74.5082,
    'Mon-Sat 10:00 AM - 5:30 PM',
    'https://belagavi.nic.in',
    'published', '2026-12-06T00:00:00Z'
  ),
  (
    'Saundatti (Savadatti) Taluk Office (Nadakacheri)',
    'ಸವದತ್ತಿ ತಾಲ್ಲೂಕು ಕಚೇರಿ (ನಾಡಕಚೇರಿ)',
    'govt_office',
    'Mini Vidhana Soudha, Saundatti, Belagavi District',
    'ಮಿನಿ ವಿಧಾನ ಸೌಧ, ಸವದತ್ತಿ, ಬೆಳಗಾವಿ ಜಿಲ್ಲೆ',
    'Belagavi', 'Saundatti', '591126',
    15.7753, 75.1183,
    'Mon-Sat 10:00 AM - 5:30 PM',
    'https://belagavi.nic.in',
    'published', '2026-12-06T00:00:00Z'
  );
