# Task backlog

Priority: **P1** = next · **P2** = soon · **P3** = optional. Follow P-02: give the user one step at a time.

## T-11 (CLOSED 10 Dec, D-29: the 8 Dec test counts) Coworker in the Sites Internal org with page-URL prompts
- Files: `testing/scheduler/coworker-sites-internal-retest.md` (A0–A7, plus the access request in §C).
- Acceptance: register rows CW-09/CW-10 filled in with screenshots, and execution verified by the status API.
- Next action: the user runs A0, or sends the access request.

## T-12 (SUPERSEDED 10 Dec, D-27/D-28: real request-list and sheet screenshots used instead) Set up the approval plugin and capture its UI
- Publish Requests Setup app (config write). The Adobe default email provider is for demo use only. An approver must be configured.
- Acceptance: real screenshots replace the placeholders on slides 7–8; RV-01…03 and AU-07 tested.

## T-13 (P1, NEEDS APPROVAL) Retest the Experience Workspace assistant
- Register the `aem-agentic-plugins` MCP in the Skills Editor, then run EW-01…11.
- Acceptance: slide 12 and appendix A4 updated with current results.

## T-14 (P1, NEXT) Visual review of the 26-slide deck by the user
- Not rendered here. The fit estimate is clean.

## T-01 (SUPERSEDED 10 Dec by the revamp) Review the Coworker slides in the deck
- **Description:** the user opens `testing/scheduler/Scheduled-Publishing-EDS.pptx` and checks **slides 13** ("Same five tasks, CX Enterprise Coworker (8 Dec)": bullets + Figures CW-04, CW-07b) **and 14** ("Four ways to schedule": a 5-column table).
- **Files:** `testing/scheduler/deck-build.js` (sections `11b`, `11c`, appendix `A4b`), the pptx, `evidence/CW-*.jpg`.
- **Acceptance:** the user says "looks fine", or the reported layout problems are fixed and the deck is rebuilt.
- **Risks:** text overflowing next to the images on slide 13; table density on slide 14 (11 pt).
- **Approach:** adjust `bullets(... { w, fontSize })` / `img(...)` sizes in deck-build.js, rebuild (see FAILED_ATTEMPTS F-21).
- **Next action:** wait for the user's feedback (the step was already given on 8 Dec).

## T-02 (DONE 10 Dec: the new deck is timed at 15:00) Decide the talk time
- 17:45 in the notes against the 15-min target. Ask the user whether to trim (e.g. shorten the times on slides 13/14 or merge 12 + 14).
- **Acceptance:** the user's choice is applied, or the overrun is explicitly accepted.

## T-03 (P1) Save the 8 Dec work to GitHub safely
- **Files:** see REPOSITORY_STATE.md "Uncommitted changes".
- **Dependencies:** K-02 (diverged main). P-13 (Sync, choose a branch).
- **Acceptance:** the work is on a feature branch (e.g. `docs/coworker-scheduling`) with a PR. `main` isn't pushed directly. The PR includes a `{branch}--bv-poc-wknd-aln--araji-adobe.aem.page` link if a link is required (the AGENTS.md rule names the old site, K-04).
- **Risks:** Sync may commit to `main`; the archive must stay gitignored unless approved; `stardust/` and `.agents/settings.json` are unrelated changes (ask whether to include them).
- **Next action:** remind the user to choose the branch in Sync, and list which files to tick.

## T-04 (P2) Fix the CI lint failure
- Add `testing/` to `.eslintignore`, or lint-fix the deck scripts. **Approval needed.**
- **Acceptance:** `npm run lint` exits 0 locally.

## T-05 (P2) Reconcile local `main` with `origin/main` (K-02)
- **Approval needed.** Make sure catalog/ stays untracked as intended by `fd2abc6`.

## T-06 (P3) Update the old drafts (`deck-draft.md`, `presentation-pack.md`) with Coworker, or mark them as historical.

## T-07 (P3) Replace old-site references (K-04): README, AGENTS.md PR rule (wording change needs approval), PR template, sitemap origin.

## T-08 (P3, deferred) Open validation items (deck A9)
- PDF scheduled unpublish through the crontab.
- Snapshot scheduling.
- AEM Assets integration (author URL needed).
- Experience Workspace re-test.
- Coworker with status access.

## T-09 (P3) Forms POC leftovers (see `testing/forms/forms-progress.md`)
- Advanced Test 4 live test after a Sync push.
- The forms-poc branch copy of the deck dates from 11 Nov.
- Test 4+ calculated fields need the user's approval.
- Never send a valid Form A entry (P-11).

## T-10 (ongoing) Keep `.ai-memory/` updated (README protocol)
