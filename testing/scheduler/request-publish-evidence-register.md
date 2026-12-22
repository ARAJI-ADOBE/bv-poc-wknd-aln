# Request Publish: test evidence register

Created 10 Dec 2026. Covers every test behind the revised deck (`Scheduled-Publishing-EDS.pptx`, 26 slides).
Detailed step logs are in `demo-progress.md` (test IDs in brackets). Screenshots are in `evidence/`.
No credentials or personal data are included. The audit log records the user's Adobe account; that is mentioned only where it matters.

> **Update, 10 Dec (later):** the user clarified that in this deck **"Request Publish" is the team's name for the scheduled publish and
> unpublish request work** (Schedule Publish, the scheduler and the schedule sheet). Mohit chose the name because the team raises requests.
> It is *not* the separate aem.live approval plugin of the same name. The deck was reframed. Rows below have been updated accordingly.

Status values:
- **Verified**: supported and verified.
- **Partial**: partially supported.
- **Unsupported (env)**: unsupported in the tested environment.
- **Blocked**: blocked by access or configuration.
- **Inconclusive**
- **Pending**: not run yet.
- **Documented**: docs only.

Environment for all rows: org `araji-adobe`, site `bv-poc-wknd-aln`, branch `main`, Experience Workspace (DA).
Preview: `main--bv-poc-wknd-aln--araji-adobe.aem.page`. Live: `….aem.live`.

## 1. Documentation research (10 Dec 2026)
| ID | Question | Finding | Source | Status |
|---|---|---|---|---|
| DR-01 | What does aem.live call "Request Publish"? (context only) | An approval workflow. The author submits from the editor (Prepare menu or Extensions); approvers get an email and the Publish Requests Inbox; actions are Approve & Publish, Approve & Publish All, Reject Request; the author can Resend or Withdraw | aem.live/docs/ew/administering/request-publish | Documented |
| DR-02 | Does that approval plugin schedule? (context only) | No date field. "Approved: Your content is published automatically" | same | Documented |
| DR-03 | Request Unpublish? | Not in the docs. Unpublish = Prepare → Unpublish (immediate, type YES) | …/authoring/publishing | Documented |
| DR-04 | Approval plugin setup (not used in this use case) | Publish Requests Setup app (email provider, allowed domains, approval rules); write access to `/.da/publish-workflow-requests.json`; authors basic_author, approvers basic_publish; Prepare row for media/PDF | request-publish | Documented |
| DR-05 | Schedule Publish setup and behaviour | `prepare` row + scheduler registration; auto-preview on scheduling; manage at da.live/apps/scheduler (Delete, no confirmation); no unpublish | …/schedule-publish | Documented |
| DR-06 | Assistant actions | "AEM agentic plugins" connector (Skills Editor). Tools: schedule_page_publish, get_schedule, cancel_page_publish, cancel_snapshot_publish; request_publish, list_pending_requests, approve_request, reject_request, withdraw_request, get_approvers_for_path, get_publish_workflow_config. Confirms before writes; acts as the signed-in user | …/agentic-plugins, request-publish-skill | Documented |
| DR-07 | Timed unpublish | Schedule sheet command `unpublish` | aem.live/docs/scheduling | Documented |
| DR-08 | Media | Media bus immutable; PDF/SVG have their own lifecycle | aem.live/docs/media | Documented |

## 2. Configuration checks (10 Dec 2026, read-only)
| ID | Check | Result | Status |
|---|---|---|---|
| CF-01 | Site config tabs | `data`, `prepare` (one row: Schedule Publish). No `publish-workflow-*` tabs | Verified: Schedule Publish enabled; the approval plugin is not set up (not needed) |
| CF-02 | `/.da/publish-workflow-requests.json` | 404 | Verified (approval plugin not used) |
| CF-03 | Org permissions sheet | Exists; CONFIG write for 2 users, content write for 4 users | Verified |
| CF-04 | Agentic plugins connector | Not visible in the site config; the Skills Editor was not opened (UI) | Inconclusive → treat as not registered |
| CF-05 | Schedule sheet | 5 past rows (19 Oct), last activated 8 Dec 13:51:46 UTC | Verified |

## 3. Native workflow: content author (Experience Workspace UI)
| ID | Scenario | Date | Expected | Actual | Verification | Evidence | Status |
|---|---|---|---|---|---|---|---|
| AU-01 | Prepare menu shows Schedule Publish after setup | 22 Oct | Visible | Preflight, Unpublish, Schedule Publish | User UI | M3 (deck fig. 1) | Verified [M3] |
| AU-02 | Schedule a never-previewed page | 22 Oct | Auto-preview, then publish at the time | Preview 404→200 at scheduling; live at 12:00:08 IST | Status API + audit log | M5 (fig. 2) | Verified [M5, M6, M8] |
| AU-03 | Edit after scheduling, no new preview | 22 Oct | ? | Live = old version | Live vs DA source | 11b, 11 (figs. 3–4) | Verified [M7, M9] |
| AU-04 | Reschedule | 22 Oct | New time only | Nothing at 12:25; live at 12:30:07 | Polling + log | 10 (fig. 5) | Verified [M10–M12] |
| AU-05 | Cancel (Delete in the scheduler app) | 22 Oct | Never published | Still 404 after its slot; no confirmation prompt | Status + log | 13 (fig. 6) | Verified [M13, M14] |
| AU-06 | Unpublish now (Prepare → Unpublish) | 22 Oct | Page removed | Preview + live DELETE; page 404 | Admin log | B5a | Verified [B5] |
| AU-07 | Request an unpublish (campaign expiry) | 19 Oct, 8 Dec | Page removed at the set time | Unpublish row in the schedule sheet; ran on time | Status API + indexer log | E1 (deck slide 7) | Verified [T5, CW-05] |
| AU-08 | Schedule more than one page in the UI | — | — | One page per dialog | UI | M5 | Verified (one page only) |
| AU-09 | Expiry date in the UI | — | — | No end-date field | UI | M5 | Unsupported (env) |

## 4. Native workflow: reviewer
| ID | Scenario | Status | Evidence |
|---|---|---|---|
| RV-01 | Reviewer sees queued requests: type, item, publishes on (time zone + countdown), **requested by** | **Verified** 22 Oct | Fig. 10 (deck slide 8) |
| RV-02 | Reviewer opens the previewed page that will go live (Open) | **Verified** 22 Oct | Fig. 10 |
| RV-03 | Reviewer cancels a request (Delete, no confirmation) | **Verified** 22 Oct [M14] | Figs. 13, 14 |
| RV-04 | Approve / reject step | **Unsupported**: the scheduler has none. The separate approval plugin exists (DR-01) but isn't used | — |
| RV-05 | Does the list show schedule-sheet (unpublish) rows? | **Inconclusive**: only editor requests were seen | — |

## 5. Experience Workspace assistant
| ID | Scenario | 22 Oct result | 10 Dec retest |
|---|---|---|---|
| EW-01 | Schedule a publish for one page | Unsupported (env): "no real-time clock"; sheet errors [W3–W5] | **Pending**: needs the connector (CF-04) |
| EW-02 | Schedule an unpublish for one page | Not reached | Pending (no documented tool; expected Unsupported) |
| EW-03 | Publish at a future date and time | Not reached | Pending |
| EW-04 | Unpublish at a future date and time | Not reached | Pending |
| EW-05 | Schedule several pages | Not reached | Pending |
| EW-06 | Unpublish several pages | Not reached | Pending |
| EW-07 | Publish and expiry in one request | Not reached | Pending |
| EW-08 | Status of a scheduled request | Not reached | Pending (get_schedule documented) |
| EW-09 | Are scheduled tasks visible? | Not reached | Pending |
| EW-10 | Modify or cancel a schedule | Not reached | Pending (cancel_page_publish documented) |
| EW-11 | (Approval plugin through the assistant) | Not tested | Out of scope (separate feature) |

The prompts are in `coworker-sites-internal-retest.md` §B.

## 6. CX Enterprise Coworker
| ID | Scenario | Date / org | Prompt | Actual | Verification | Evidence | Status |
|---|---|---|---|---|---|---|---|
| CW-01 | Single publish at a set time (W1) | 8 Dec · Adobe ACS Internal | Guided prompt (`phase6b-workspace-prompt.md`) + "approved — 18:02 IST" | Crontab row; live 18:25:04 IST | Status API + indexer log (by Ema) | CW-04, CW-05 | Verified [CW9] |
| CW-02 | Schedule then cancel (W2) | same | same | Row removed before its time; never live | Status 404 + DA source | CW-05 | Verified |
| CW-03 | Reschedule (W3) | same | same | Live 18:45:04 only | Status | CW-05 | Verified |
| CW-04 | Bulk publish, 4 pages (W4) | same | same | All live 18:50:04–:10 | Status ×4 | CW-05 | Verified |
| CW-05 | Publish + timed unpublish (W5) | same | same | Live 18:50, removed 19:05:07 | Indexer "deleted"; 404 | — | Verified |
| CW-06 | Time zone handling | same | Times given in IST | Converted correctly to UTC | Readback | CW-04 | Verified |
| CW-07 | Status / queue / completion check by Coworker | same | Step 4 of the prompt | Cannot: status API and aem.live blocked | Coworker's own report | CW-07b | Unsupported (env) |
| CW-08 | Missing time | same | Literal `[HH:MM]` | Refused to guess | Screenshot | — | Verified (safe) |
| CW-09 | Org used | 8 Dec | — | Adobe ACS Internal org (URL `@adobeacsinternal`) | Screenshots | CW-02 | The user considers the Coworker test done (10 Dec); not repeated in Sites Internal |
| CW-10 | Extra page-URL prompts (publish, unpublish, bulk, campaign window, status) | — | `coworker-sites-internal-retest.md` §A | — | — | — | Optional |

Distinction kept for every Coworker row: **explained** ≠ **claimed** ≠ **created** (checked by the DA sheet read-back) ≠ **executed** (checked by the status API).

## 7. Page and asset lifecycle
| ID | Scenario | Date | Result | Status |
|---|---|---|---|---|
| PG-01 | Scheduled publish of a page | 22 Oct, 8 Dec | On time | Verified |
| PG-02 | Scheduled unpublish of a page (sheet) | 19 Oct, 8 Dec | On time | Verified |
| PG-03 | Cancel a scheduled publish | 22 Oct, 8 Dec | Never published | Verified |
| PG-04 | Cancel a scheduled **unpublish** | — | Not run (same mechanism: remove the row) | Pending |
| PG-05 | Cancelling a schedule does not change the current live page | 22 Oct | Live page unaffected | Verified (by design: only the queued action is removed) |
| IM-01 | Image goes live with its page | 22 Oct | Copied to the media bus on preview | Verified [B2, B4] |
| IM-02 | Image reachable before the page publishes | 22 Oct | Yes (hash URL) | Verified [B3] |
| IM-03 | Image after the page is unpublished | 22 Oct; **re-checked 10 Dec** | Still 200 on preview + live, any path | Verified |
| IM-04 | Unpublish an image on its own | — | No UI option; media bus immutable (docs) | Unsupported (Documented) |
| FR-01 | Fragment published with its page? | 22 Oct | No | Verified [A3–A5] |
| FR-02 | Fragment scheduled on its own | 22 Oct | Yes; the page fixed itself | Verified [A7, A8] |
| FR-03 | Page live before its fragment | 22 Oct | Raw link shown as a yellow button to a 404 | Verified [A5] |
| FR-04 | Fragment unpublished while its page is live | — | Not run (expected: broken link) | Pending |
| FR-05 | Fragment page state today | 10 Dec | Page and fragment both live | Verified |
| PDF-01 | PDF preview | 22 Oct | Works; byte-identical | Verified [X1c] |
| PDF-02 | PDF Prepare menu | 22 Oct | Preflight, Unpublish (immediate), Schedule Publish | Verified [X1c] |
| PDF-03 | PDF scheduled publish / unpublish runs | — | Not run | Pending |
| PDF-04 | PDF state today | 10 Dec | Preview 200, live 404 | Verified |
| EX-01 | Expiry from metadata | 22 Oct | Not native in EDS | Documented |

## 8. Re-checks on 10 Dec 2026 (read-only)
- All 8 W-pages: 6 live, downhill-skiing-wyoming + whistler-mountain-biking 404.
- `scheduled-publish-test` live; `scheduled-cancel-test` preview only; `sched-asset-page` 404/404; `expiry-test-page` preview 200 (previewed 16 Nov 04:12 UTC, the same bulk event as the forms incident, not by these tests).
- Audit log 8 Dec 14:00 → 10 Dec: no entries.

## 9. Scheduled unpublish without the schedule sheet (checked 21 Dec 2026)
| ID | Question | Finding | Source | Status |
|---|---|---|---|---|
| SU-01 | Can Schedule Publish (editor plugin) unpublish a live page at a set time? | **No.** The dialog has only date/time + Schedule; the plugin sends `{org, site, path, userId, scheduledPublish}` to `helix-snapshot-scheduler …/schedule/page`, with no action field | Plugin source `adobe/da-live` `blocks/edit/da-prepare/actions/scheduler/utils.js`; UI M5 | Verified (code + UI) |
| SU-02 | Can the scheduler service unpublish at all? | **No.** When a job runs, the publish worker only calls admin **POST** `live` (page) or POST `snapshot` publish. There is no unpublish/DELETE `live` code path. Routes: register, schedule page/snapshot, delete schedule, get schedule | `adobe/helix-snapshot-scheduler` `publish/src/index.js`, `register/src/index.js` (main, pushed 20 Dec 2026) | Verified (code) |
| SU-03 | Scheduling an already-live page again | Republishes it at the time (it does not take it down) | M10–M12 (22 Oct) | Verified |
| SU-04 | Experience Workspace assistant (agentic plugins) | Tools: schedule_page_publish, get_schedule, cancel_page_publish, cancel_snapshot_publish. **No scheduled-unpublish tool** | aem.live agentic-plugins (re-read 21 Dec) | Documented |
| SU-05 | Snapshots | Scheduling a snapshot publishes its pages; no documented way for a snapshot to unpublish a page | aem.live snapshots-reviews, admin API | Not documented |
| SU-06 | Immediate unpublish (no timing) | Prepare → Unpublish (type YES), or Sidekick. Removes preview + live | aem.live publishing; B5 | Verified |
| SU-07 | Coworker | Timed unpublish only through the schedule sheet (W5, 8 Dec). It reported DA tools incl. unpublish (immediate), but no scheduler tool and no clock | CW1, CW-05 | Verified (sheet) / immediate not tested |
| SU-08 | Ema | Timed unpublish only through the schedule sheet (T5, 19 Oct). It can't wait between chat turns; immediate unpublish via the admin API is technically possible but forbidden by rule P-01 | 19 Oct workbook; P-01 | Verified (sheet) |
| SU-09 | Can the **scheduler** (dialog or app) unpublish a live page at all? | **No.** Delete only cancels a pending request; the live page stays live | M14; scheduler source | Verified |
| SU-10 | Sidekick unpublish | Yes (needs the `publish` role); keeps the preview, unlike the editor Unpublish | aem.live sidekick | Documented, not tested |
| SU-11 | Experience Workspace assistant, immediate unpublish | No unpublish tool in the docs (agentic plugins; request-publish skill lists content_preview / content_publish only) | aem.live, re-read 22 Dec | Documented (absent) |
