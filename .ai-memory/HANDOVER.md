# Handover

_Written 8 Dec 2026, end of session 001. **Re-verified 10 Dec 2026 08:46 UTC (session 002): no changes.**_

## Executive summary
The scheduled-publishing study is finished. Four approaches were tested on the sandbox site:
- **Manual editor plugin:** Tested.
- **Ema** (this assistant): 5/5 tasks, 19 Oct.
- **Experience Workspace:** unsuccessful, 22 Oct.
- **CX Enterprise Coworker:** **5/5 tasks on 8 Dec**, but it couldn't verify go-live itself; Ema verified it.

The deck has been rebuilt with the Coworker results, but it hasn't been reviewed or committed. A separate Forms POC was
finished in November.

## Exact stopping point (session 002, 10 Dec 2026)
1. SUPERSEDED: the "review slides 13–14" step. The user moved on to the review feedback instead, and that deck is archived.
2. The deck was rebuilt as **"Request Publish"** (26 slides), with an evidence register, a feedback closure matrix, a report and a retest pack
   (all in `testing/scheduler/`).
3. The work stopped at a **decision point**: three items need the user or a config approval (see below). Nothing has been committed.

## Do this next (one step per turn: P-02), updated 10 Dec (later)
1. DONE 22 Dec: the summary was approved and the full deck updated. **Now: the user Syncs both decks (to a branch, P-13).** Then optional: the Experience Workspace assistant retest, a Coworker immediate-unpublish test (needs an explicit request).
   Earlier: **the user's re-check of the fixed 4-slide POC summary** (slides 2–3 fixed 10 Dec; preview them first with `testing/scheduler/pptx-preview.js`). Then a new Sync (the GitHub copy is older). Optional: apply the same callout fix to the 26-slide deck slides 6–8.
   Previously: **the user's visual check of the 4-slide POC summary** (`testing/scheduler/Request-Publish-POC-Summary.pptx`, for the POC meeting), then of the 26-slide backup deck (it wasn't rendered here). Focus on the callouts on slides 6, 7 and 8, and the tables on 3, 5, 12 and 15.
2. Optional, needs approval (a site config change): register the agentic plugins connector, then retest the Experience Workspace assistant (EW-01…10).
3. Save to GitHub through Sync on a **new branch** (P-13). Files: REPOSITORY_STATE.md list + `testing/scheduler/` new files (incl. Request-Publish-POC-Summary.pptx, summary-deck-build.js) + `archive/`.

Done or closed: the Request Publish reframe (D-27); reviewer and author screenshots (real ones, no placeholders); the Coworker test (accepted per D-29).

## Files to read first
- `.ai-memory/MASTER_CONTEXT.md`, `USER_PREFERENCES.md`
- `testing/scheduler/demo-progress.md`: the "Phase 6b" section at the end (CW1–CW12)
- `testing/scheduler/request-publish-revamp-report.md`, `feedback-closure-matrix.md`, `request-publish-evidence-register.md`, `coworker-sites-internal-retest.md`
- `testing/scheduler/deck-build.js` (rewritten 10 Dec; the old one is in `archive/`)
- `testing/scheduler/phase6b-workspace-prompt.md`

## Critical facts to keep right
- **Experience Workspace ≠ CX Enterprise Coworker.** Never call Workspace "Coworker" (P-07, P-07b).
- Crontab = UTC, 5-minute ticks, active only after a **preview** of the sheet, and the sheet JSON needs `total/limit/offset`.
- The editor plugin publishes the **preview** at run time, not the editor content.
- Coworker's results are labelled **"verified by Ema"**.
- **Request Publish = approval (no date). Schedule Publish = timing. Unpublish = immediate; timed only through the schedule sheet.** Don't mix them up.
- The 22 Oct Experience Workspace result is **historical**. Don't present it as current.

## Known blockers
- No credentials for the AI's own git push, so the user must use Sync.
- Local `main` has diverged from origin (K-02).
- CI lint fails on testing scripts (K-01). This doesn't affect the site.

## Verification requirements
- Before you claim any page state, check it with the admin **status API** (read-only), and use the audit log with `from`/`to`.
- Don't claim the deck renders correctly; only the user can check it.
- Run `npm run lint` after any code change (it is expected to fail on testing/*.js until T-04 is done).

## Rules that must continue
- Preview only; never publish (P-01).
- No remote writes without the user's explicit request in the current message.
- One step per turn, with screenshot names and evidence labels (P-02 to P-04).
- Update the progress log after each step (P-05).
- No commits or pushes without approval; the repo is public.
