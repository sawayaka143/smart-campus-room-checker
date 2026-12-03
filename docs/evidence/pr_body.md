## Summary
Clarifies the validation message when a user requests a duration greater than 120 minutes (for example, 121 minutes), while keeping booking decisions, `ReasonCode`, and frozen fictional `BOOKINGS` data unchanged.

Related issues:
- Refs #1
- Refs #2

## Changed Files
- `src/lib/contract.ts`: add `MESSAGES.DURATION_TOO_LONG` (`Duration exceeds the 120-minute maximum. Enter 1 to 120 minutes.`).
- `src/lib/validate.ts`: return `MESSAGES.DURATION_TOO_LONG` when `durationMinutes > MAX_DURATION_MINUTES` while keeping `reasonCode: "INVALID_DURATION"`.
- `src/lib/availability.ts`: prefer `v.message` when provided by `validateInput`, falling back to `MESSAGES[v.reasonCode]`.
- `src/lib/acceptance.test.ts`: update T5 expected message and add regression test for 121-minute over-limit feedback.

## Test Evidence
- `npm test`: 19 / 19 passed (Vitest v2.1.9)
- `npm run lint`: passed (0 errors)
- `npm run typecheck`: passed (0 errors)
- `npm run build`: passed (`vite build`)

## Before / After Screenshots
**Before** (121 minutes showed generic `1 to 120 minutes` message):
![Before: 121-minute request showing generic validation message](https://raw.githubusercontent.com/sawayaka143/smart-campus-room-checker/main/docs/img/01_before_121min_validation.png)

**After** (121 minutes shows specific `Duration exceeds the 120-minute maximum` message):
![After: 121-minute request showing specific over-limit validation message](https://raw.githubusercontent.com/sawayaka143/smart-campus-room-checker/main/docs/img/03_after_121min_validation.png)

## Risks
- Low risk: only the error message text for `durationMinutes > 120` changed; `reasonCode` remains `"INVALID_DURATION"`, so UI styling and existing acceptance rules (AC1-AC6) remain intact.
- **Review Gate**: Awaiting independent human teammate review before merge (do not self-approve).
