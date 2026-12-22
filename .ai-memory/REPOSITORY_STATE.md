# Repository state at handover

_Captured 8 Dec 2026, 14:21 UTC._

## Git
| Item | Value |
|---|---|
| Branch | `main` (a feature branch was never created this session) |
| HEAD | `fd2abc683bb48ae13afff1b5bd09f2a073d609dc`: local commit that stops tracking catalog/ files (removes 3 catalog/*.json from the index) |
| origin/main | `7687a06`: "Merge pull request #4 from ARAJI-ADOBE/aem-20261116-1016" (after `7ef3828` "Update 1 file") |
| Divergence | **local 1 ahead / 2 behind** origin/main (K-02) |
| Remote branches (ls-remote) | main, aem-20261116-1016, forms-poc (`3feed2f`), docs/scheduled-publishing-deck, fix/restore-deck, test/scheduler-e2e-log |
| Fetch refspec | `+refs/heads/main:refs/remotes/origin/main` only (K-03) |
| Repo visibility | **public** (GitHub API, 8 Dec) |
| Push credentials | The AI's own `git push` has no credentials; the user pushes with **Sync** (P-13) |

Recent history: `fd2abc6` (local) ← `d41f5dd` "Update 41 files" (16 Nov Sync to main) ← `63f7312` PR #3 restore deck ← `604ae6f` PR #2 deck ← `6cf9fec` PR #1 scheduler log.

## Uncommitted changes (nothing staged)
| Path | Change | Belongs to | Commit? |
|---|---|---|---|
| `testing/scheduler/Scheduled-Publishing-EDS.pptx` | Modified: 30 slides with Coworker | 8 Dec scheduling | Yes, after the user's review |
| `testing/scheduler/deck-build.js` | Modified: slides 11b, 11c, A4b, text updates | 8 Dec | Yes |
| `testing/scheduler/demo-progress.md` | Modified: Phase 6b, CW1–CW12 | 8 Dec | Yes |
| `testing/scheduler/phase6b-workspace-prompt.md` | New: the Coworker prompt | 8 Dec | Yes |
| `testing/scheduler/evidence/CW-0{2,4,5,7b,8}-*.jpg` | New: 5 screenshots | 8 Dec | Yes (they show only the test chat; the user's name isn't in them, but check before publishing) |
| `.ai-memory/*` (except the archive) | New: memory system | 8 Dec | Yes, suitable for git (no secrets, no new personal data) |
| `.ai-memory/CONVERSATION_HISTORY.md` | New, **gitignored** | 8 Dec | **Only with the user's approval** (`git add -f`) |
| `.gitignore` | Modified: excludes the archive | 8 Dec | Yes |
| `AGENTS.md` | Modified: "Project memory" section appended (existing rules unchanged) | 8 Dec | Yes |
| `.agents/settings.json` | Modified: the stardust plugin was added **before** this session; the project-management add-on was added 8 Dec at the user's request | Settings | Ask the user |
| `stardust/` | Untracked folder with only `.gitignore` (plugin set-up, 17 Nov) | Unrelated | Ask the user |

## Build and test status (actually run)
- `npm run lint` on 8 Dec: **FAILS**, 275 errors / 3 warnings, **only** in `testing/scheduler/deck-build.js`, `testing/forms/deck-build.js` and `testing/forms/notes2md.js` (K-01). Site code had no lint errors.
- There are no automated tests in the repo.
- The deck build ran successfully (`written …Scheduled-Publishing-EDS.pptx`). The visual render was **not** checked.

## Live system state (Tested 8 Dec, read-only)
- Crontab: 5 rows of 19 Oct, activated 13:51:46 UTC 8 Dec.
- W-pages: 6 live, downhill-skiing-wyoming + whistler-mountain-biking 404 (preview 200 on all).
- DA config: `prepare` row present.

## Environment requirements
- Node 24 (CI), `npm ci` for the lint tools.
- Deck builds: `npm i --prefix /tmp/deckbuild pptxgenjs@3`.
- Local preview: `npx -y @adobe/aem-cli up` (AGENTS.md).

## Suggested git commands (run only after the user approves; the user normally uses Sync)
```sh
git switch -c docs/coworker-scheduling
git add .gitignore AGENTS.md .ai-memory \
  testing/scheduler/Scheduled-Publishing-EDS.pptx testing/scheduler/deck-build.js \
  testing/scheduler/demo-progress.md testing/scheduler/phase6b-workspace-prompt.md \
  testing/scheduler/evidence/CW-02-tools-precheck.jpg testing/scheduler/evidence/CW-04-approved-times.jpg \
  testing/scheduler/evidence/CW-05-sheet-readback.jpg testing/scheduler/evidence/CW-07b-final-report-limits.jpg \
  testing/scheduler/evidence/CW-08-cleanup-readback.jpg
git status   # check: .ai-memory/CONVERSATION_HISTORY.md, .agents/settings.json and stardust/ must NOT be staged
git commit -m "docs(testing): CX Enterprise Coworker scheduling test, deck update, AI memory"
git push -u origin docs/coworker-scheduling   # then open a PR to main
# Optional, only if approved (the repo is public):
# git add -f .ai-memory/CONVERSATION_HISTORY.md
```
Offline backup without git: copy the whole `.ai-memory/` folder, **including** `CONVERSATION_HISTORY.md`, somewhere private.

## UPDATE 10 Dec 2026, 10:18 UTC: the user's Sync pushed to `main`
- Commit `3a479c2` "Update 21 files" (on top of `66acf5f`, a re-created "stop tracking catalog/" commit) is now **on origin/main** (0 ahead / 0 behind). It contains both decks, both builders, archive/, the CW screenshots, the register/matrix/report/retest files, demo-progress.md, .gitignore, AGENTS.md, .agents/settings.json and stardust/.gitignore.
- **Not synced:** `.ai-memory/` (still untracked). The divergence K-02 is resolved by this sync.
- GitHub link for the summary deck: https://github.com/ARAJI-ADOBE/bv-poc-wknd-aln/blob/main/testing/scheduler/Request-Publish-POC-Summary.pptx (public repo; `testing/*` is not served on the website).
