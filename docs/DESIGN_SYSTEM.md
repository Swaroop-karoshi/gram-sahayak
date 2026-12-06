# Design System — GramSahayak

## 1. Brand & Visual Identity
- **Primary Color:** Deep Forest Green (`#1B4332` / `#2D6A4F`) — conveys public trust, agriculture, and stability.
- **Surfaces:** Warm Off-White (`#FAF9F6`) and Soft Mint/Sage (`#EDF6F0`, `#F4F9F5`).
- **Text:** Dark Charcoal (`#1F2937`) and Muted Slate (`#4B5563`) for high contrast (≥ 4.5:1 WCAG AA).
- **Accent:** Saffron (`#D97706` / `#EA580C`) used sparingly for primary CTA highlights, progress indicators, and key icons.
- **Semantic Status Colors (Always paired with Icon + Text):**
  - Potentially Eligible: Green (`#15803D` on `#DCFCE7`) + CheckCircle icon
  - Needs More Info: Amber (`#B45309` on `#FEF3C7`) + HelpCircle icon
  - Not Currently Eligible: Muted Slate/Red (`#6B7280` on `#F3F4F6`) + XCircle icon

## 2. Typography
- **Latin:** `Inter` via `next/font/google`
- **Kannada:** `Noto Sans Kannada` via `next/font/google`
- **Base Size:** `16px` (`1rem`), Kannada body line-height `1.65` to ensure conjuncts and vowel signs (`ಒತ್ತಕ್ಷರ`) never clip on small Android screens.

## 3. Mobile-First & Low-Literacy Ergonomics
- Designed at `360px` width first.
- All interactive touch targets ≥ `48px × 48px`.
- Visual choice cards with icons instead of dense dropdowns.
- Persistent **"🔊 Listen"** (`ListenButton`) on key screens using Web Speech API.
- Always-visible language switcher (`ಕನ್ನಡ` / `English`).
- Respects `prefers-reduced-motion`.
