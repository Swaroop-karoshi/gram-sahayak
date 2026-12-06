# Contributing to GramSahayak

Thank you for helping build GramSahayak for rural families in Belagavi and Karnataka!

## Development Rules
1. **Never fabricate government data.** Every scheme, benefit amount, eligibility rule, and application center must cite an official source URL and verification date.
2. **Kannada is first-class.** Every UI string must exist in both `messages/en.json` and `messages/kn.json`. Run `pnpm check:i18n` before committing.
3. **Deterministic eligibility.** Never put eligibility logic in React components or LLM prompts. All rules belong in `src/engine/` and the database.
4. **Never commit secrets.** `.env*` files (except `.env.example`) are gitignored.

## Local Setup
1. `pnpm install`
2. `cp .env.example .env.local`
3. `pnpm dev`
4. Run `pnpm lint && pnpm typecheck && pnpm test:unit` before opening a PR.
