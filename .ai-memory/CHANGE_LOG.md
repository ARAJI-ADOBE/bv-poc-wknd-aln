# Change log

Newest first. Repo commits are in `git log`; this also records changes **outside git** (DA content, config, schedules).

## 22 Dec 2026
- Later: the user approved the summary deck ("looks fine"). Full deck updated to match: callout fix on slides 6–8 (crops + mark()), slide 11 unpublish matrix, slides 12/13/16 and A7 updated. Both decks need a Sync to reach GitHub.
- Later: the unpublish matrix moved into summary slide 3 ("Publish and unpublish results", 4 tool columns incl. Ema as the developer view); slide 4 = assets, findings, next steps.
- Summary deck slide 4 is now "Unpublishing, assets and next steps", with a matrix of unpublishing a live page (now / at a set time) for the scheduler, the Experience Workspace editor and assistant, Coworker and Ema. GitHub copy is outdated: needs a Sync.

## 21 Dec 2026
- Research only (no changes): scheduled unpublish without the schedule sheet is **not possible** with Schedule Publish (the service code only publishes), the Experience Workspace assistant, Coworker or Ema. Evidence register §9.

## 10 Dec 2026 (session 002)
- Later: summary slide 2 callouts fixed (cropped screenshots, circle under each box) and slide 3 overlap fixed (fixed row heights, separate prompts box). New QA helper `testing/scheduler/pptx-preview.js`. **The local summary deck is newer than the copy on GitHub** (synced 10:18 UTC): it needs another Sync.
- Later: new 4-slide POC summary deck `testing/scheduler/Request-Publish-POC-Summary.pptx` + `summary-deck-build.js` (8:00 talk time).
- Later: the user clarified "Request Publish" = our scheduled request work. Deck reframed (slides 3, 4, 5, 7, 8, 10, 12, 13, 14, 16, appendix), no placeholders left; register, matrix, report and memory updated. The project-management add-on is kept on (user).
- Request Publish revamp:
  - `testing/scheduler/deck-build.js` rewritten; deck rebuilt (26 slides).
  - Old deck and builder kept in `testing/scheduler/archive/`.
  - New files: `request-publish-evidence-register.md`, `feedback-closure-matrix.md`, `request-publish-revamp-report.md`, `coworker-sites-internal-retest.md`.
  - Phase 8 added to `demo-progress.md`.
  - No DA, config or live changes (all checks read-only).
- Resumed from memory; repo, deck and live site verified unchanged since 8 Dec. Added `sessions/SESSION_002.md`. No site or DA changes.
- (End of session 001) project-management add-on enabled in `.agents/settings.json` at the user's request.

## 8 Dec 2026 (session 001)
- **Live system (done by CX Enterprise Coworker in a test the user approved):**
  - DA `/.helix/crontab`: added 6 rows; activated with preview (400, then 200 at 12:33:19 UTC); removed W2; moved W3; activated again at 12:33:43 UTC.
  - Pages went live through the schedule:
    - 12:55 UTC: climbing-new-zealand
    - 13:15 UTC: gastronomic-marais-tour
    - 13:20 UTC: riverside-camping-australia, ski-touring-mont-blanc, surf-camp-costa-rica, west-coast-cycling
    - 13:20 UTC: whistler-mountain-biking, unpublished again at 13:35
  - Cleanup at 13:51:44 UTC: Coworker's rows removed, the sheet activated again, the 5 original rows identical.
- **Repo (uncommitted):**
  - `testing/scheduler/phase6b-workspace-prompt.md` (new: the Coworker prompt)
  - `testing/scheduler/demo-progress.md` (Phase 6b, CW1–CW12, deck note)
  - `testing/scheduler/deck-build.js` + `Scheduled-Publishing-EDS.pptx` (Coworker slides 13–14, A4b; 30 slides)
  - `testing/scheduler/evidence/CW-*.jpg` (5 new)
  - `.ai-memory/` (new)
  - `.gitignore` (archive excluded)
  - `AGENTS.md` (memory pointer appended)
- The AI's own notes were updated: "Coworker" ≠ Experience Workspace.

## 16 Nov 2026
- Forms: SOP v1.1, deck updates, a show-and-tell deck. The DA rewrite incident (D3) was fixed with an approved upload + preview of 5 pages.
- Sync push to `main`: `d41f5dd` "Update 41 files". Later `7ef3828` and the PR #4 merge `7687a06` on the remote; local commit `fd2abc6` (catalog untracked).

## 11 Nov 2026
- Forms: advanced form (`/forms-poc/advanced-form`, `/forms-poc/advanced`) uploaded and previewed. Block extended (28b5d8e on forms-poc). Experience Workspace forms test (`ws-*`, `ws2-*` pages).

## 4–5 Nov 2026
- Forms POC: branch `forms-poc` with the form block, Form A + B, D1 fix, Power Automate saving, deck/SOP/script.

## 22 Oct 2026
- DA config `prepare` row added; site registered in the scheduler (an API key was created).
- Test pages created: scheduled-publish-test, scheduled-cancel-test, sched-frag-page + fragment, sched-asset-page, expiry-test.pdf, expiry-test-page.
- Experience Workspace test: 8 pages re-previewed; the user's incomplete crontab row 6 was added and later removed.
- Deck built and revised (v1–v5, then renamed); PRs #2, #3.

## 19 Oct 2026
- Ema crontab tests T1–T5. Pages went live: beervana-portland, tahoe-skiing, 4 magazine pages. arctic-surfing went live and was unpublished. PR #1.

## 16 Oct 2026
- Accidental live publish of 10 pages (interrupted run). Led to rule P-01.
