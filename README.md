# Smart Campus Room Availability Checker

Room availability checker for **Aurora Hall** (North Wing, capacity 40) using frozen fictional bookings. Built with React 18, TypeScript, Vite, Tailwind CSS, and Vitest.

## Acceptance Criteria

- **AC1**: Start time must be in the future.
- **AC2**: Duration must be a whole number from 1 to 120 minutes (`> 0` and `<= 120`).
- **AC3**: Overlapping bookings are unavailable.
- **AC4**: A blocked room is unavailable.
- **AC5**: The result is clear, and existing bookings remain unchanged.
- **AC6**: Invalid inputs show understandable feedback.

## Setup and Run

```bash
npm install
npm run dev        # Start local dev server at http://localhost:5173
```

## Tests and Quality Checks

```bash
npm test           # Run Vitest suite
npm run lint       # Run ESLint
npm run typecheck  # Run TypeScript type check
npm run build      # Build production bundle into dist/
```

## Project Layout

| File | Layer | Role |
|---|---|---|
| `src/lib/contract.ts` | Data | Types, frozen fictional `BOOKINGS`, `MESSAGES`, date parse and format |
| `src/lib/validate.ts` | Validation | AC1, AC2, AC6: start parse, future check, duration 1 to 120 |
| `src/lib/availability.ts` | Calculation | AC3, AC4, AC5: blocked check, overlap check, pure read-only evaluation |
| `src/App.tsx`, `src/components/ResultBanner.tsx` | UI | Form, result banner, read-only booking schedule |
| `src/lib/acceptance.test.ts` | Tests | Shared acceptance tests T1 to T8 and edge cases |

Fictional data only. No authentication, no network calls, and no persistent storage.
