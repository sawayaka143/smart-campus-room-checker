# Practice #13 Prompts Log

Student: Yeskenov Aldiyar, ID 24B031763, group Thursday, 9:00-12:00.
AI tool: Antigravity IDE (version 2.37.0), model Gemini 4 Hydrogen (Medium) for initial build and Gemini 4 Hydrogen (High) for verification and finalization.

## Prompt 1: Main Session Request

User prompt (with Lesson #13 - Practice PDF attached):
```text
Complete
```

User clarifications (via interactive prompt):
- Repository setup: Create `week14/practice_work13/project` as a new Git repo and push to a new GitHub repo via `gh` CLI.
- Teammate / review handling: Working individually. Prepare everything locally and on GitHub, and document the solo/NO MERGE status honestly.

User follow-up instruction:
```text
You must take screenshots. I have logged in to GitHub in your browser pane, so you can open and take screenshots as you need.
```

## Prompt 2: Read-Only AI PR Review (Task #07)

Prompt sent to the read-only `research` subagent:
```text
You are a read-only AI code reviewer for Practice #13 Task #07. Review the PR diff at c:\KBTU\KBTU_SWE\week14\practice_work13\evidence\pr_diff.patch and the surrounding source files in c:\KBTU\KBTU_SWE\week14\practice_work13\project\src\.

Assign three review perspectives:
1. Security (permissions, secrets, input handling, XSS/injection risks)
2. Performance (unnecessary work, allocations, regressions)
3. Tests (missing cases, weak assertions, edge cases around 0, 120, 121, 999, >4 digits, overlap/blocked/adjacent)

For each finding, report:
- Perspective (Security / Performance / Tests)
- File path and exact line number(s)
- Severity (Info / Low / Medium / High)
- Concrete evidence from the files you read and what is observed.

Do not modify any files. Return a structured Markdown review.
```

Summary of response: Returned 8 findings across Security (2 Low, 1 Info), Performance (1 Low, 1 Info), and Tests (1 Medium, 2 Low). We inspected all 8 findings independently against the source files in `REPORT.md` Section 7.

## Prompt 3: Final Completeness Re-Check

User prompt:
```text
Hey, check this: c:\Users\esken\AppData\Local\Temp\handoff-practice13.md
I want to be 100% sure that we've completed everything for this practice work. It's the last one and I want it done. Re-check stuff and report what's missing or not.
```

Summary of response: Audited local artifacts, build runs, `ste-lint.py`, the rendered PDF, and live GitHub repository state against Lesson #13 slides. Reported the PDF footer (`Practice #12`), table wrapping (`Performance`), STE-100 lint findings, missing PR screenshots, missing repo report/screenshots, and open `<<FILL IN>>` placeholders.

## Prompt 4: Apply Fixes

User prompt:
```text
Yes, fix those 3 points you listed.
```

Summary of response: Fixed the PDF footer and table widths in `.agents/scripts/build_practice12.py` and `.agents/scripts/build_practice13.py`. Resolved STE-100 lint findings and solo status in `REPORT.md`, `PROMPTS.md`, and `EMAIL.txt`. Attached before/after screenshots on PR `#3`, added report and screenshots under `docs/` on `main`, and rebuilt the PDF.
