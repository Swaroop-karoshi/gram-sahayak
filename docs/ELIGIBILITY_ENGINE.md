# Deterministic Eligibility Engine — GramSahayak

## 1. Core Principle
**Deterministic eligibility, AI explains.**  
The LLM never evaluates eligibility rules or decides whether a citizen qualifies. All eligibility decisions are computed by pure TypeScript functions in `src/engine/`.

## 2. Module Structure (`src/engine/`)
- `types.ts`: Domain types (`ApplicantProfile`, `HouseholdInput`, `SchemeRule`, `RuleGroup`, `ConditionResult`, `SchemeEvaluationResult`, `EligibilityStatus`).
- `units.ts`: Exact conversions for Karnataka land measurements:
  - `1 acre = 40 gunthas` (`1 guntha = 0.025 acres`)
  - `1 hectare = 2.47105 acres`
- `conditions.ts`: Atomic evaluators for operators: `eq`, `neq`, `in`, `not_in`, `gte`, `lte`, `between`, `exists`, `boolean`.
- `evaluator.ts`: Evaluates scheme status (`published` + `verified`), validity dates, geography, nested `all_of` / `any_of` rule groups, and `exclusion` rules.
- `scoring.ts`: Transparent profile match indicator (`satisfied / total`) labeled *"Profile match indicator — not a probability of approval"* and ranking comparator.
- `household.ts`: Runs evaluation per family member and at household level, respecting `one_per_household` / `per_member` flags to avoid double-counting benefits.

## 3. Result Classes
1. **`potentially_eligible`**: All known mandatory conditions satisfied, no exclusion triggered, zero mandatory unknowns. Always lists `verification_required` items (e.g., e-KYC, official land record check).
2. **`needs_more_info`**: No mandatory failure or exclusion, but ≥ 1 mandatory condition has `unknown` input. Lists exact missing fields so the UI can prompt inline.
3. **`not_currently_eligible`**: ≥ 1 mandatory condition failed OR ≥ 1 exclusion rule matched. Explains why in plain EN/KN.

## 4. Test Coverage Target
`tests/unit/engine/` must achieve ≥ 90% coverage across all branches, including boundary values, guntha/acre/hectare conversions, nested groups, exclusions, expired schemes, unverified schemes, and household de-duplication.
