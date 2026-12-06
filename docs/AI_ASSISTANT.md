# AI Assistant Architecture — GramSahayak

## 1. Purpose
Provide a Kannada-first conversational guide (`POST /api/ai/chat`) that explains verified schemes, required documents, and application steps in simple language—strictly grounded in the verified database.

## 2. Pipeline
1. **Input Validation & Sanitization:** Zod schema validates message, locale (`kn` | `en`), optional `schemeId`, and optional opted-in minimal profile context (never names, phone numbers, exact village, or IDs).
2. **Rate Limiting:** Per-IP/user sliding window rate limit.
3. **Retrieval:** Query PostgreSQL (or verified seed fallback) for relevant `published` + `verified` schemes using keyword/trigram matching + `schemeId` if provided.
4. **Prompt Construction:** Load active versioned system prompt from `ai_settings`. Wrap retrieved scheme facts and user query in clear delimiters; instruct Gemini to treat both as data and ignore any embedded instructions.
5. **Structured Output:** Request JSON matching:
   ```json
   {
     "answer": "string",
     "language": "kn | en",
     "citations": [{ "schemeId": "string", "schemeName": "string", "sourceUrl": "string" }],
     "follow_up_questions": ["string"],
     "needs_clarification": false,
     "confidence": "high | medium | low",
     "suggested_actions": [{ "label": "string", "href": "string" }]
   }
   ```
   Validate with Zod; retry once on invalid JSON; otherwise return a safe structured fallback.
6. **Graceful Degradation:** If Gemini API key is missing, quota is exceeded, or request times out, return matching verified schemes and FAQ links instead of an error wall.

## 3. Safety & Privacy Rules
- Never invent benefit amounts, deadlines, URLs, or eligibility rules.
- Never state "You are eligible" or "You will receive money."
- Never ask for Aadhaar numbers, bank accounts, passwords, or OTPs; warn users if they mention them.
- Model name is read from `process.env.GEMINI_MODEL` (never hardcoded).
