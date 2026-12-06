# Data Sources & Verification Log — GramSahayak

**Last Audit Date:** 2026-12-06  
**Geography:** Belagavi District, Karnataka (15 Taluks verified via `https://belagavi.nic.in`)

> **Integrity Rule:** Only officially verified facts are marked `published`. Unconfirmed fields are set to `null` or flagged `needs_verification`.

## 1. Verified Schemes

| # | Scheme Name | Official Source URL(s) | Date Checked | Status | Notes / Unresolved Gaps |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | **PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)** | https://pmkisan.gov.in | 2026-12-06 | `published` | ₹6,000/yr in 3 installments of ₹2,000; exclusions: income tax payers, gov employees (excl. Group D), pensioners ≥ ₹10,000/mo, practicing professionals. |
| 2 | **PM Fasal Bima Yojana (PMFBY)** | https://pmfby.gov.in | 2026-12-06 | `published` | Crop insurance for loanee/non-loanee & tenant farmers; premiums 2% Kharif, 1.5% Rabi, 5% commercial/horticultural. |
| 3 | **Gruha Lakshmi (Karnataka)** | https://sevasindhugs.karnataka.gov.in | 2026-12-06 | `published` | ₹2,000/month to woman head of family on AAY/BPL/APL ration card (1 per family). Excludes income-tax payers, GST filers, gov employees. |
| 4 | **Anna Bhagya (Karnataka)** | https://ahara.karnataka.gov.in / https://sevasindhu.karnataka.gov.in | 2026-12-06 | `published` | Free supplementary food grains for AAY & BPL (Priority) ration card holders in Karnataka. Exact current cash/grain split varies by state notification (`verify_on_portal`). |
| 5 | **Yuva Nidhi (Karnataka)** | https://sevasindhugs.karnataka.gov.in | 2026-12-06 | `published` | ₹3,000/month (graduates), ₹1,500/month (diploma) for up to 2 years if unemployed ≥ 180 days post-graduation. |
| 6 | **Shakti Scheme (Karnataka)** | https://sevasindhu.karnataka.gov.in | 2026-12-06 | `published` | Free travel for Karnataka-domiciled women, girl students & transgender persons in ordinary/express KSRTC/NWKRTC/BMTC/KKRTC buses. |
| 7 | **MGNREGA** | https://nrega.nic.in | 2026-12-06 | `published` | Guarantees 100 days/year of unskilled manual wage employment per rural household (adults ≥ 18 yrs). |
| 8 | **SSP Post-Matric Scholarship (Karnataka)** | https://ssp.postmatric.karnataka.gov.in | 2026-12-06 | `published` | Post-matric scholarships for SC/ST/OBC/EBC/Minority students in Karnataka; exact income cap varies by department/category. |
| 9 | **Ayushman Bharat — Arogya Karnataka (AB-ARK)** | https://arogya.karnataka.gov.in | 2026-12-06 | `published` | Cashless secondary/tertiary healthcare for PHH/BPL/AAY households; co-payment model for APL households. |
| 10 | **Karnataka Udyogini Scheme** | https://kswdc.karnataka.gov.in / https://myscheme.gov.in | 2026-12-06 | `published` | Subsidized micro-enterprise loans for Karnataka women aged 18–55 (income < ₹1.5L General, < ₹2L SC/ST; relaxed for widows/PwD). Exact current max loan cap marked `verify_on_portal`. |
| 11 | **Indira Gandhi National Old Age Pension (IGNOAPS)** | https://nsap.nic.in / https://myscheme.gov.in | 2026-12-06 | `published` | Monthly pension for BPL citizens aged ≥ 60 years. Exact combined central+state monthly amount varies by age slab (`verify_on_portal`). |
| 12 | **Sandhya Suraksha Yojana (Karnataka)** | https://sevasindhu.karnataka.gov.in | 2026-12-06 | `needs_verification` | Senior citizen pension (age ≥ 65, Karnataka resident, low income, not receiving other gov pension). Exact current monthly amount & income threshold awaiting direct GO check (`needs_verification`). |

## 2. Verified Geography & Centers
- **Belagavi 15 Taluks:** Verified from `https://belagavi.nic.in` on 2026-12-06.
- **Application Centers:** Seeded with official district/taluk administrative & Grama One/CSC reference offices where coordinates are approximate taluk headquarters (`verification_status = pending_verification` unless exact building coordinates are confirmed via official directory).
