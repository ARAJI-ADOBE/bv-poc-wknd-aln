# Session 001: 8 Dec 2026

**Goal (user):** repeat the scheduled-publishing tests from the manual and Ema rounds in "coworker", and test them.

## What happened
1. Recapped the manual (22 Oct) and Ema (19 Oct) results. Checked the starting state of the 8 W-pages (preview only, not live).
2. The user chose the **guided** prompt. The AI first assumed "coworker" meant Experience Workspace. **The user corrected this:
   it is CX Enterprise Coworker** (experience.adobe.com), a separate tool that had never been tested.
3. The prompt was re-targeted and an access check added (`testing/scheduler/phase6b-workspace-prompt.md`).
4. Coworker pre-check: it has the DA API but **no status API and no aem.page/live access**. It read the crontab correctly.
   Verified read-only (no audit-log entries).
5. Approval: the first message had a literal `[HH:MM]`, and Coworker refused to guess. Resent with 18:02 IST, so S = 18:25 IST.
6. Coworker wrote the rows. The first activation failed with 400 (missing `limit`), and it fixed this itself. It then did the
   cancel and reschedule.
7. Ema verified: **5/5 pass** (12:55, W2 never, 13:15, 13:20 ×4, whistler 13:20 → removed 13:35 UTC).
8. Final report from Coworker: honest; it labelled go-live evidence "user-reported".
9. Cleanup: Coworker removed only its rows. Ema verified the sheet is identical to the 5 October rows. 6 pages stay live (user decision).
10. Deck updated: slides 13–14 and appendix A4b; 30 slides; talk time 17:45.
11. The `.ai-memory/` system was created (this folder), the archive was gitignored, and a pointer was added to AGENTS.md.

## Decisions
D-11 … D-19 (see DECISIONS.md).

## Open at the end
T-01 review slides 13–14 (waiting for the user) · T-02 talk time · T-03 commit on a branch through Sync · K-01 lint · K-02 divergence.

## Exact next action
Get the user's feedback on slides 13–14 (HANDOVER.md "Do this next", item 1).
