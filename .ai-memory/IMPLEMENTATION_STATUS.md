# Implementation status (10 Dec 2026)

## Session 002 additions
- **Done:** documentation research on Request Publish, Schedule Publish and agentic plugins; config checks; asset re-checks; deck rebuilt (26 slides);
  evidence register; feedback closure matrix; report; retest pack.
- **Blocked:** reviewer UI screenshots and the Request Publish author dialog (not set up); Coworker in Sites Internal (access).
- **Needs approval:** Request Publish setup and connector registration (site config changes).
- **Pending:** Experience Workspace assistant retest; page-URL Coworker prompts; PDF unpublish runs; fragment unpublish while its page is live.
- **Completed, not verified:** the deck's visual layout (not rendered).

(The 8 Dec status follows.)

## Completed and verified
| Item | Evidence |
|---|---|
| Editor Schedule Publish enabled (`prepare` row + registration) | DA config read 8 Dec; M1, M2b |
| Manual scheduling tests M0–M14 (auto-preview, preview-not-editor, reschedule, cancel) | demo-progress.md, audit log |
| Ema crontab tests T1–T5 (19 Oct) | Workbook + audit log re-check 22 Oct |
| Phase 4 fragment + image scenarios A, B; C answered | demo-progress.md A1–A10, B1–B5 |
| Phase 5 expiry research + PDF lifecycle (X1–X1c) | demo-progress.md |
| Experience Workspace test (22 Oct): unsuccessful, documented | W1–W8, screenshots W-01…04 |
| **CX Enterprise Coworker test (8 Dec): 5/5 pass**, independently verified by Ema | CW1–CW12; status API; audit log; DA source diff |
| Crontab cleanup back to the 5 Oct rows (identical) | DA source diff 13:5x UTC 8 Dec |
| Forms POC: Form A, Form B, OneDrive saving, D1 fix, advanced form Tests 1–3 live | forms-progress.md |
| Persistent memory system `.ai-memory/` | This folder |

## Completed, not verified
| Item | What's missing |
|---|---|
| Deck rebuilt with Coworker slides 13, 14 + appendix A4b (30 slides) | **Visual check** by the user (no renderer here) |
| Coworker screenshots copied into `testing/scheduler/evidence/` (CW-02, 04, 05, 07b, 08) | — (CW-01/03/06/07 weren't separate images or weren't needed) |

## Partial
| Item | State |
|---|---|
| Forms advanced Test 4 (confirmation page, commit 95ba1a6 on forms-poc) | Pass locally; live test needs a Sync push (status per forms-progress.md #29) |
| Demo checklist items 6–8 in demo-progress.md | Delivered in the deck; checkboxes never ticked |

## In progress
- **User review of deck slides 13–14** (the active task, see HANDOVER.md).

## Not started
- Trimming the deck to 15 min (if the user wants it).
- Updating `deck-draft.md` / `presentation-pack.md` with Coworker.
- Fix for the lint failure (K-01); old-site references (K-04).

## Blocked
- Commit/push of the 8 Dec work: needs the user (Sync) and a branch choice; local `main` has diverged (K-02).

## Deferred (user decisions)
- AEM Assets image test (needs the author URL + DA connection).
- Snapshot scheduling test.
- PDF scheduled-unpublish run (X2–X4).
- Experience Workspace re-test.

## Needs user approval
- Committing `.ai-memory/CONVERSATION_HISTORY.md` (public repo).
- Any change to `.eslintignore`, README, AGENTS.md rules, sitemap, or the crontab old rows.
- Any DA write or preview call.
