# Failed attempts and lessons learned

Don't repeat these without new evidence.

| ID | Date | What was tried | What happened | Root cause | Resolution / lesson |
|---|---|---|---|---|---|
| F-01 | 16 Oct 2026 | A "publish all" run | Interrupted; **10 pages went live by accident** | The AI called publish | Rule P-01: preview only |
| F-02 | 19 Oct | Ema in-session polling | One poll output was trimmed (E1); the audit log lags ~1 min (O2) | Tool output limits; log ingestion | Re-query the log after ≥1 min before concluding "no entry" |
| F-03 | 22 Oct | **Experience Workspace** scheduling (5 tasks) | No schedule created: "no real-time clock"; `content_read` Bad Request ×6; "cannot read or write" the sheet; fallback had a **past date** (Jul 2025) and a wrong activation step ("open the URL"); its pre-check re-previewed 8 pages twice | Tool limits in that environment | Recorded as "unsuccessful in our environment", not "unsupported". For a retest, give the time and forbid preview in the pre-check |
| F-04 | 22 Oct | Ema preview calls in Phase 5 | Blocked by the platform's change-approval guard (uploads were allowed) | Governance safeguard | The user previews from the UI, or explicitly asks the AI in the current message |
| F-05 | 22 Oct | Renaming the .pptx in the GitHub web editor | The file was emptied (2 bytes) | Web editor behaviour with binaries | Restored through branch fix/restore-deck (PR #3). Rename locally only |
| F-06 | 22 Oct | Prediction "PDFs have no Prepare menu" | Wrong: PDFs have Preflight / Unpublish / Schedule Publish | — | Test before claiming |
| F-07 | 22 Oct | Log query at 06:51 for M11 | Missed the preview entry | ~1 min log lag | Re-query (see F-02) |
| F-08 | 22 Oct | Using the user's .pptx template | The attachment only arrived as a text extract (twice) | Chat attachment handling | Use Adobe defaults; don't ask for the template again |
| F-09 | Nov | Ema `git push` | No credentials, even with the toggle on | Environment | The user pushes with **Sync → Code** |
| F-10 | Nov | DA / git access after a session restart | 401 | Permissions drop on restart | The user re-enables Settings → LLM/Agent permissions |
| F-11 | 4 Nov | First typing of Form A rows in DA | Not saved | DA didn't save | Retyped. Mentioned as a DA authoring risk |
| F-12 | 4–5 Nov | Form block with no submit URL | Native GET reload leaked field values into the URL (D1) | form.js attached no handler | Fixed on forms-poc (4d600dd, 26d5e95) |
| F-13 | 5 Nov | Forms Submission Service / local SDK for saving | Rejected | Needs an allowlist + Adaptive Forms, or AEM Forms CS | Power Automate flow instead |
| F-14 | 16 Nov | Forms pages in DA | All /forms-poc pages were rewritten at 04:12 UTC; sheet links became `…-form-json` | **Unknown** (under the user's account, 3 s) | Re-uploaded and previewed with approval. If forms vanish, check the href for `-json` first. The adventure pages' preview time is the same 04:12 UTC (same event?) |
| F-15 | 8 Dec | The AI assumed "coworker" = Experience Workspace (from an old note) | Wrong tool; the user corrected it | The old note called "Coworker" a nickname | Confirm which tool when "coworker" is mentioned (P-07b) |
| F-16 | 8 Dec | Approval message with a placeholder `[HH:MM]` | The user sent it literally; Coworker refused to guess (good) | The prompt asked the user to edit it | Give **pre-filled** messages with the actual time and a validity window |
| F-17 | 8 Dec | Coworker's first crontab activation | Preview **400 "invalid sheet; expecting limit of type number"** | Its sheet JSON lacked `total`/`limit`/`offset` | Include numeric `total`, `limit`, `offset` (+ `:type: sheet`) when writing DA sheet JSON. Coworker fixed it itself |
| F-18 | 8 Dec | Reading `…aem.page/.helix/crontab.json` publicly | Not JSON | `.helix` isn't served that way | Use the DA source + `status` API (`preview.lastModified`) |
| F-19 | 8 Dec | Audit-log query with `since=3h` | Empty | Parameter not honoured | Use `from=…&to=…` (ISO UTC) |
| F-20 | 8 Dec | Writing to the AI's own notes folder with a shell command | Blocked by the platform | Sandbox rule | The file edit tool works (specific to this tool) |
| F-21 | any | Rebuilding the decks after `/tmp` is cleared | `pptxgenjs` is missing | /tmp is wiped | `npm i --prefix /tmp/deckbuild pptxgenjs@3`, then run with `NODE_PATH=/tmp/deckbuild/node_modules` |

## Remaining uncertainties
- Whether the editor plugin title is matched case-sensitively; how to unregister a site; whether the scheduler app lists crontab jobs; snapshot scheduling.
- Whether Experience Workspace would pass now (not re-tested since 22 Oct).
- Whether Coworker can verify status with other gateway settings.
- The cause of the 16 Nov 04:12 UTC rewrite.
| F-22 | 10 Dec | Numbered circles placed *beside* callout boxes on small, uncropped screenshots | The user saw the circles on the wrong controls; slide 3 table overlapped the prompts (PowerPoint auto row heights, `h="0"`) | Tiny controls + side badges; no fixed row heights | Crop screenshots to the relevant area, put the circle directly under the box, set `rowH`. Preview layouts with `testing/scheduler/pptx-preview.js` (pptx → HTML) + a Playwright screenshot before handing over |
