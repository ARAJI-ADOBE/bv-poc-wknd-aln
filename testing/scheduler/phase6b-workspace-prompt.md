# Phase 6b: CX Enterprise Coworker test, guided prompt (8 Dec 2026)

Tool: CX Enterprise Coworker (experience.adobe.com/#/@adobeacsinternal/coworker), not the Experience Workspace
assistant in the DA editor (that one was tested 22 Oct).

Same tasks, pages and relative times as `phase6-workspace-superprompt.md` (W1–W5 = Ema T1–T5).
Changes from the 22 Oct Experience Workspace prompt, each fixing a blocker seen then, plus an access check (Coworker runs outside the DA editor):
- The current date and time are given in the prompt, and again at approval (22 Oct: "no real-time clock").
- The pre-check must be read-only, with no preview calls (22 Oct: it re-previewed all 8 pages, twice).
- Both mechanisms are named, and the prompt says which tasks each can do (W5 unpublish = sheet only).
- The activation step and the date format are spelled out (22 Oct: past date, "open the URL to activate").

Before pasting, replace `[HH:MM]` with the current IST time.

## Prompt (copy everything between the lines)

---
You are helping me run a controlled scheduled-publishing test on an AEM Edge Delivery Services site. ACTUALLY PERFORM the scheduling actions, don't just explain them. If you cannot do something, say so clearly (see "If you can't do something").

DATE AND TIME (you have no clock, so use this)
- Right now it is [HH:MM] IST on Tuesday 8 December 2026 (IST = UTC+05:30).
- When I reply "approved" I will also give you the time. Use that time to work out S.

SITE
- Org: araji-adobe · Site: bv-poc-wknd-aln · Branch: main · Content source: Document Authoring (da.live)
- Preview: https://main--bv-poc-wknd-aln--araji-adobe.aem.page
- Live: https://main--bv-poc-wknd-aln--araji-adobe.aem.live
- Always show times in IST AND UTC.

PAGES (all previewed but NOT live, which is the required starting state)
- W1: /us/en/adventures/climbing-new-zealand
- W2: /us/en/adventures/downhill-skiing-wyoming
- W3: /us/en/adventures/gastronomic-marais-tour
- W4 (bulk): /us/en/adventures/riverside-camping-australia, /us/en/adventures/ski-touring-mont-blanc, /us/en/adventures/surf-camp-costa-rica, /us/en/adventures/west-coast-cycling
- W5: /us/en/adventures/whistler-mountain-biking

TIMING
S = the first 5-minute mark (:00, :05, :10 …) that is at least 20 minutes after the approval time I give you.
- W1: PUBLISH at S.
- W2: PUBLISH at S+10, then CANCEL it before S+10 so it never publishes.
- W3: PUBLISH at S+10, then RESCHEDULE it to S+20 (before S+10).
- W4: PUBLISH all 4 pages together at S+25, in as few actions as possible.
- W5: PUBLISH at S+25 AND UNPUBLISH at S+40.

STEP 1: PRE-CHECK AND PLAN (read-only, no changes)
0. First list which tools or connections you have for this site (for example Document Authoring / da.live content tools, or the AEM admin API at admin.hlx.page for status, preview and logs). If you cannot access this site at all, stop and tell me exactly why.
1. For each of the 8 pages, check status only: preview exists, live does NOT exist. Do NOT preview, publish or edit anything in this step. If a page is already live, stop and tell me.
2. Read the schedule sheet /.helix/crontab and list its existing rows.
3. Tell me which mechanism you will use for each of W1–W5, and whether you can do it.
4. Show the plan as a table: task, page(s), action, time in IST and UTC, and the exact sheet row you will add.
5. Wait for me to reply "approved" and give you the time before changing anything.

STEP 2: EXECUTE (after "approved")
Create all schedules, then do the W2 cancellation and W3 reschedule. After each action, report what you did, the exact tool/API/UI action you used, and the success response or error.

STEP 3: CONFIRM THE SCHEDULES EXIST
Show evidence that each schedule is really saved (the stored sheet rows read back, the scheduled-items list or an audit-log entry). Label each item "SCHEDULED (evidence: …)" or "NOT CONFIRMED".

STEP 4: VERIFY EXECUTION
At or after each scheduled time, check each page's live status (live URL works or is 404, plus the live last-modified time) and any audit-log entries. Expected:
- W1, W3, W4 (all 4), W5: live at their times (W3 at S+20, NOT at S+10)
- W2: never live
- W5: removed from live at S+40
If you cannot wait or check by yourself, tell me exactly when to come back and what to check, then continue when I do.

STEP 5: FINAL REPORT
Give a table: task · page · planned time (IST/UTC) · action · executed? (Yes / No / Not verified) · evidence (timestamp, status, log entry) · notes. Then list the mechanism used, every error or retry, every manual step I had to do, and any limitations you hit.

STRICT RULES
- NEVER publish or unpublish a page directly or immediately (no Publish/Unpublish button, no direct live API call). Every go-live and removal must come from a schedule.
- Previewing the schedule sheet /.helix/crontab (to switch it on) is allowed. Previewing anything else is not.
- Do NOT touch any other page, edit page content or change the site configuration.
- In /.helix/crontab, do NOT delete or change the 5 existing rows (they belong to an earlier test). Only add new rows, and only remove rows you added yourself.
- Do NOT claim something was scheduled or executed without evidence. Say "not verified" instead.
- Ask me before doing anything not described here.

IF YOU CAN'T DO SOMETHING
For each task you cannot do, state (a) what you tried, (b) the exact error or reason, (c) whether it is a permission, product or tool limitation, and (d) the closest supported alternative, with the exact steps I would take.

REFERENCE (how scheduling has worked on this site before)
(a) Schedule sheet /.helix/crontab: a sheet with columns `when` and `command`. Times are UTC and jobs run on 5-minute ticks.
    - Example row: when = "at 10:30 am on the 19th day of October in 2026", command = "publish /us/en/adventures/beervana-portland".
    - Several commands can go in one cell, one per line. "unpublish /path" is supported.
    - Cancel = remove the row before its time. Reschedule = change its `when`.
    - Rows only take effect after the sheet is PREVIEWED (preview of /.helix/crontab.json). Opening the URL in a browser does NOT switch it on.
    - Dates must be in the future: December 2026, not an earlier year.
(b) Editor plugin: in the da.live editor, Prepare menu → Schedule Publish (already enabled for this site). It previews the page automatically and offers publish only, no unpublish. Scheduled items are listed and can be deleted at https://da.live/apps/scheduler (that app lists and deletes; scheduling happens in the editor).
Docs: https://www.aem.live/docs/ew/administering/schedule-publish · https://www.aem.live/docs/scheduling
---
