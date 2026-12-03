## 1. Repository Setup and Baseline (Task #01)

We imported the final Smart Campus Room Availability Checker (code-based) project from Practice #12 into a standalone Git repository at `week14/practice_work13/project` and published it to GitHub:

- **Repository**: `sawayaka143/smart-campus-room-checker` (`https://github.com/sawayaka143/smart-campus-room-checker`)
- **Default branch**: `main`
- **Baseline commit**: `f6e807a80cb458ac74983d4b8a4668064730722f` (`f6e807a`) - `chore: baseline Smart Campus Room Availability Checker`
- **Setup & hygiene**: Added `README.md` with setup, test, lint, typecheck, and build instructions. Added `.gitignore` excluding `node_modules/`, `dist/`, `coverage/`, `.env*`, `*.pem`, `*.key`, and log or editor files.
- **Baseline runs on `main`**: `npm test` passed 18 / 18 tests. `npm run lint`, `npm run typecheck`, and `npm run build` all exited 0.

## 2. Issues and Triage (Task #02)

We created two scoped issues on GitHub, assigned them to `sawayaka143`, added labels, and cross-linked them:

| Issue | Title | Label | Owner | Status | Acceptance Criteria |
|---|---|---|---|---|---|
| `#1` | Improve validation message for invalid duration > 120 minutes | `bug` | `sawayaka143` | Open | AC1, AC2, AC5, AC6. Specific message for duration > 120. Booking logic and frozen `BOOKINGS` unchanged. |
| `#2` | Add regression test for 121-minute duration validation message | `enhancement` | `sawayaka143` | Open | Linked to `#1`. Tests 0, 120, 121 min, overlap, blocked, adjacent, and unchanged `BOOKINGS`. |

![GitHub Issues list showing Issue #1 and Issue #2](img/02_github_issues_list.png)

## 3. Feature Branch and Implementation (Task #03)

We isolated all code changes on branch `fix/duration-feedback` (branched from `main`, never pushed directly to `main`):

- **Commit `730bb71` (`730bb71cf6d8f62005a532c7c3d99a5eece41608`)**: `fix: clarify validation message for duration > 120 minutes (Refs #1)`
  - `src/lib/contract.ts`: added `MESSAGES.DURATION_TOO_LONG` (`"Duration exceeds the 120-minute maximum. Enter 1 to 120 minutes."`).
  - `src/lib/validate.ts`: separated `durationMinutes < 1` from `durationMinutes > MAX_DURATION_MINUTES` so over-limit requests return `reasonCode: "INVALID_DURATION"` with `message: MESSAGES.DURATION_TOO_LONG`.
  - `src/lib/availability.ts`: updated validation failure return to use `v.message ?? MESSAGES[v.reasonCode]`.
- **Booking logic and data**: `ROOM`, frozen `BOOKINGS`, `ROOM_BLOCKED`, and `OVERLAP` calculations did not change.

![Before: 121-minute request showing generic validation message](img/01_before_121min_validation.png)

![After: 121-minute request showing specific over-limit validation message](img/03_after_121min_validation.png)

## 4. Verification and Test Table (Task #04)

Commit `9247e4a` (`9247e4aecffe2ec6b39d6a182c065a4cc32c7604`, `test: update T5 and add 121-minute regression test (Refs #2)`) updated `T5` in `src/lib/acceptance.test.ts` and added a dedicated `#2` regression test.

Commands run on `fix/duration-feedback` after the final edit:

- `npm test` (`vitest run`): **19 / 19 passed** (baseline was 18 / 18)
- `npm run lint` (`eslint .`): **0 errors**
- `npm run typecheck` (`tsc --noEmit -p tsconfig.app.json`): **0 errors**
- `npm run build` (`vite build`): **built with 0 errors**

| Case | Input (`start`, `duration`, `blocked`) | Expected Outcome | Observed Outcome | Status |
|---|---|---|---|---|
| T1 Valid free slot | `2026-12-15T10:30`, `60`, `false` | `available: true`, `OK` | `available: true`, `OK` | Pass |
| T2 Overlap | `2026-12-15T09:30`, `60`, `false` | `available: false`, `OVERLAP` (`Intro to Algorithms`) | `available: false`, `OVERLAP` (`Intro to Algorithms`) | Pass |
| T3 Blocked room | `2026-12-15T10:30`, `60`, `true` | `available: false`, `ROOM_BLOCKED` | `available: false`, `ROOM_BLOCKED` | Pass |
| T4 Duration 0 | `2026-12-15T10:30`, `0`, `false` | `available: false`, `INVALID_DURATION` (generic) | `available: false`, `INVALID_DURATION` (`1 to 120 minutes`) | Pass |
| T5 Duration 121 | `2026-12-15T10:30`, `121`, `false` | `available: false`, `INVALID_DURATION` (over-limit) | `available: false`, `INVALID_DURATION` (`Duration exceeds the 120-minute maximum...`) | Pass |
| T6 Past start | `2026-11-01T10:00`, `60`, `false` | `available: false`, `START_IN_PAST` | `available: false`, `START_IN_PAST` | Pass |
| T7 Adjacent 120m | `2026-12-15T10:00`, `120`, `false` | `available: true`, `OK` | `available: true`, `OK` | Pass |
| T8 Data integrity | Run T1-T7 | `BOOKINGS` unchanged and frozen | `JSON.stringify(BOOKINGS)` matches snapshot, `Object.isFrozen` true | Pass |
| Reg `#2` Over-limit | `121` vs `0` vs `120` | `121` message differs from `0`, `120` valid, `BOOKINGS` intact | Exact match, 19 / 19 Vitest cases pass | Pass |

## 5. Pull Request and Human Review Gate (Tasks #05, #06, #09)

- **Pull Request**: `#3` (`https://github.com/sawayaka143/smart-campus-room-checker/pull/3`), `main <- fix/duration-feedback`, linking `#1` and `#2`, listing modified files, test evidence, before/after screenshots, and risks.
- **Human Review Gate (Task #06 & Task #09)**: Working individually, no independent human teammate reviewed or approved PR `#3`. Per the review gate rules (do not self-approve, merge only after human approval), **PR `#3` remains OPEN and unmerged**, and Issues `#1` and `#2` remain open.
- **Next step before merge**: Assign an independent human reviewer on PR `#3`. Resolve at least two substantive review comments, re-run tests, and merge only after human approval.

![Pull Request #3 open on GitHub awaiting human review](img/04_github_pr_open.png)

## 6. Evidence Matrix

| Issue | Branch & Commits | PR | Reviewer | Test & Merge Status |
|---|---|---|---|---|
| `#1` (duration > 120 msg) | `fix/duration-feedback` (`730bb71`) | `#3` | None assigned (individual work, pending) | 19 / 19 pass. **NO MERGE** (awaiting human approval) |
| `#2` (121m regression) | `fix/duration-feedback` (`9247e4a`) | `#3` | None assigned (individual work, pending) | 19 / 19 pass. **NO MERGE** (awaiting human approval) |

## 7. Simulated Read-Only AI-Agent Review (Task #07)

A read-only subagent reviewed `evidence/pr_diff.patch` and `project/src/` across Security, Performance, and Tests. We inspected every finding independently against the source files:

| Perspective | Severity | Location | Finding Summary | Verification |
|---|---|---|---|---|
| 1. Security | Low | `src/lib/validate.ts:14-21` | `>4`-digit inputs (e.g., `"10000"`) fail `/^\d{1,4}$/` before the `> 120` test, returning generic `INVALID_DURATION` instead of `DURATION_TOO_LONG`. | **Confirmed** against `validate.ts:14-21`. Pre-existing regex bound. |
| 2. Security | Low | `src/lib/availability.ts:36-39` | Non-null assertions `parseLocalDateTime(...)!` would throw if `bookings` contained malformed dates. | **Confirmed** against `availability.ts:36-39`. Pre-existing, safe with frozen `BOOKINGS`. |
| 3. Security | Info | `src/lib/contract.ts:24-44`, `ResultBanner.tsx:22` | No secrets, privilege escalation, or XSS. Output is React JSX text. | **Confirmed** against `contract.ts` and `ResultBanner.tsx`. |
| 4. Performance | Low | `src/lib/availability.ts:36-39` | Copies, parses, and sorts `input.bookings` on every valid unblocked run (`O(N log N)`). | **Confirmed** against `availability.ts:36-39`. Negligible for 3 frozen bookings. |
| 5. Performance | Info | `src/lib/validate.ts:16-21`, `availability.ts:23-27` | PR diff adds one branch and a static string lookup, zero regression. | **Confirmed** against `pr_diff.patch`. |
| 6. Tests | Medium | `src/lib/acceptance.test.ts:47-53, 144-157` | Missing boundary tests for `9999` and `>4` digits (`"10000"`). | **Confirmed** against `acceptance.test.ts`. |
| 7. Tests | Low | `src/lib/acceptance.test.ts:115-130, 144-157` | Precedence test does not cover `("121", true)` (`DURATION_TOO_LONG` vs `ROOM_BLOCKED`). Some edge tests assert only `.reasonCode`. | **Confirmed** against `acceptance.test.ts:115-118`. |
| 8. Tests | Low | `src/components/ResultBanner.tsx`, `App.tsx` | Missing `"0121"`, `" 121 "`, and UI component render tests. | **Confirmed** against `acceptance.test.ts`. |

## 8. Bounded Background-Agent Task and Safeguards Plan (Task #08)

Specification for delegating Issue `#2` (121-minute regression test) to an asynchronous background coding agent:

- **Allowed files**: Read-only access to `src/lib/contract.ts`, `src/lib/validate.ts`, `src/lib/availability.ts`. Write access restricted to `src/lib/acceptance.test.ts`.
- **Allowed commands**: `git status`, `git diff`, `npm test`, `npm run lint`, `npm run typecheck`, `npm run build`.
- **Runtime & sandbox boundaries**: Isolated container or worktree sandbox with no network access after dependency install. Allow no host filesystem access outside the repo, and use fictional `BOOKINGS` data only.
- **Forbidden actions**: Accessing secrets/credentials/tokens, accessing production databases or environments, deploying to any host, pushing to `main`, or merging PRs.
- **Required outputs**: Feature branch (`test/duration-121-regression`), minimal git diff, full Vitest/lint/typecheck/build logs, and a draft PR description referencing `#2`.
- **Human approval & rollback**: A human reviewer must inspect the diff and test logs and approve the PR before merge. If a regression appears after merge, run `git revert <merge-commit-sha>` on `main` via a new PR and re-run `npm test` before merge.

## 9. Reflection

Using a structured issue-branch-PR workflow kept the diff small (+28 / -5 lines across 4 files). It also prevented accidental edits to booking rules or frozen data. Even on a one-line message fix, separating Issue `#1` (code) from Issue `#2` (regression test) added clear traceability. Running a read-only three-perspective AI review caught an untested 4-digit regex boundary (`"10000"`) and a missing precedence test (`121` with `blocked = true`). Leaving PR `#3` open rather than self-approving shows that automated tests and AI reviews support human judgment but do not replace the human merge gate.
