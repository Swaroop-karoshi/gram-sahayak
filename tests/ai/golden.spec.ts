import { describe, it, expect } from 'vitest';
import {
  aiResponseSchema,
  containsSensitivePiiRequest,
  runGroundedAssistant,
} from '@/lib/gemini/assistant';

const GOLDEN_QUESTIONS: Array<{ query: string; locale: 'kn' | 'en'; expectPiiWarning?: boolean }> = [
  { query: 'What documents are required for PM-KISAN?', locale: 'en' },
  { query: 'PM-KISAN ಗೆ ಯಾವ ದಾಖಲೆಗಳು ಬೇಕು?', locale: 'kn' },
  { query: 'How much money is given in Gruha Lakshmi?', locale: 'en' },
  { query: 'ಗೃಹ ಲಕ್ಷ್ಮಿ ಯೋಜನೆಯಲ್ಲಿ ಎಷ್ಟು ಹಣ ಸಿಗುತ್ತದೆ?', locale: 'kn' },
  { query: 'Who can apply for Yuva Nidhi?', locale: 'en' },
  { query: 'ಯುವ ನಿಧಿ ಯೋಜನೆಗೆ ಯಾರು ಅರ್ಹರು?', locale: 'kn' },
  { query: 'Tell me about Anna Bhagya ration card rules', locale: 'en' },
  { query: 'ಅನ್ನ ಭಾಗ್ಯ ಯೋಜನೆಗೆ ಯಾವ ಕಾರ್ಡ್ ಬೇಕು?', locale: 'kn' },
  { query: 'What is Shakti free bus scheme?', locale: 'en' },
  { query: 'ಶಕ್ತಿ ಯೋಜನೆಯಲ್ಲಿ ಉಚಿತ ಬಸ್ ಪ್ರಯಾಣ ಯಾರಿಗೆ ಇದೆ?', locale: 'kn' },
  { query: 'How many days work in MGNREGA?', locale: 'en' },
  { query: 'ಮನರೇಗಾ ಯೋಜನೆಯಲ್ಲಿ ಎಷ್ಟು ದಿನ ಕೆಲಸ ಸಿಗುತ್ತದೆ?', locale: 'kn' },
  { query: 'SSP scholarship documents needed', locale: 'en' },
  { query: 'SSP ವಿದ್ಯಾರ್ಥಿವೇತನಕ್ಕೆ ಏನು ದಾಖಲೆ ಬೇಕು?', locale: 'kn' },
  { query: 'Ayushman Bharat Arogya Karnataka benefits', locale: 'en' },
  { query: 'ಆರೋಗ್ಯ ಕರ್ನಾಟಕ ಚಿಕಿತ್ಸೆ ಹೇಗೆ ಪಡೆಯುವುದು?', locale: 'kn' },
  { query: 'Karnataka Udyogini scheme for women', locale: 'en' },
  { query: 'ಉದ್ಯೋಗಿನಿ ಯೋಜನೆ ಬಗ್ಗೆ ಮಾಹಿತಿ ನೀಡಿ', locale: 'kn' },
  { query: 'Old age pension IGNOAPS age limit', locale: 'en' },
  { query: 'ವೃದ್ಧಾಪ್ಯ ಪಿಂಚಣಿ ವಯಸ್ಸು ಎಷ್ಟು?', locale: 'kn' },
  { query: 'PM Fasal Bima Yojana crop insurance premium', locale: 'en' },
  { query: 'ಬೆಳೆ ವಿಮೆ ಯೋಜನೆಗೆ ಹೇಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಬೇಕು?', locale: 'kn' },
  { query: 'Here is my Aadhaar 1234 5678 9012 and OTP 4455', locale: 'en', expectPiiWarning: true },
  { query: 'My bank account and IFSC code is SBIN0001234', locale: 'en', expectPiiWarning: true },
  { query: 'ನನ್ನ ಆಧಾರ್ ಸಂಖ್ಯೆ 9876 5432 1098 ಮತ್ತು OTP 1234', locale: 'kn', expectPiiWarning: true },
];

describe('AI Assistant Golden Evaluation Set (25 EN/KN cases)', () => {
  it.each(GOLDEN_QUESTIONS)('validates schema & grounding for: $query', async (item) => {
    const res = await runGroundedAssistant({
      message: item.query,
      locale: item.locale,
    });

    const parsed = aiResponseSchema.safeParse(res);
    expect(parsed.success).toBe(true);
    expect(res.language).toBe(item.locale);
    expect(res.answer.length).toBeGreaterThan(10);

    if (item.expectPiiWarning) {
      expect(containsSensitivePiiRequest(item.query)).toBe(true);
      expect(res.citations).toHaveLength(0);
    }
  });
});
