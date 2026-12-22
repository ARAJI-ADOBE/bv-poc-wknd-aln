# Master context

_Last updated: 10 Dec 2026 (session 002); first written 8 Dec (session 001). Verified against the repo and the live admin APIs on that date unless marked otherwise._

## 1. What this project is

`araji-adobe/bv-poc-wknd-aln` is an **AEM Edge Delivery Services (EDS)** site, the WKND adventure/magazine demo,
used as a **sandbox for proofs of concept** by a delivery team at Adobe. The user is an **EDS beginner** with little time,
working in a **shared environment**. They work only through chat and the preview: no terminal (see USER_PREFERENCES.md).

There are two workstreams:

| Workstream | Goal | State (8 Dec 2026) | Detailed log |
|---|---|---|---|
| **A. Scheduled publishing** | Show and compare the ways to schedule publish/unpublish in EDS: the manual editor plugin, Ema (this assistant), Experience Workspace, and **CX Enterprise Coworker**. Also investigate assets, fragments and expiry. Deliver ONE deck | All tests done. Deck updated with Coworker on 8 Dec; **waiting for the user to review slides 13–14** | `testing/scheduler/demo-progress.md` |
| **B. Forms POC** | Two working forms: Form A typed by hand in DA, Form B made by Ema. Saving to OneDrive without AEM Forms. Compare DA, Ema and Experience Workspace | Done and demoed 5–16 Nov; a few open items | `testing/forms/forms-progress.md` |

**"Ema"** is the Experience Modernization Agent: the AI assistant working in this repo, which wrote these files.

## 2. Environment (Tested 8 Dec 2026)

| Item | Value |
|---|---|
| Org / site / branch | `araji-adobe` / `bv-poc-wknd-aln` / `main` |
| Code | GitHub `ARAJI-ADOBE/bv-poc-wknd-aln`, **public** |
| Content | Document Authoring (DA): `content.da.live/araji-adobe/bv-poc-wknd-aln/` (from the site config and `.migration/project.json`) |
| Preview / live | `https://main--bv-poc-wknd-aln--araji-adobe.aem.page` / `.aem.live` (home page `/us/en`; `/` is 404 by design) |
| DA config | Sheets `data` (empty) + `prepare` (one row: title `Schedule Publish`) |
| Scheduler app | `da.live/apps/scheduler`; site registered 22 Oct (registration created an admin API key) |
| Schedule sheet | `/.helix/crontab`: 5 past rows from 19 Oct (restored 8 Dec); last activated 8 Dec 13:51:46 UTC |
| CI | `.github/workflows/main.yaml` runs `npm ci && npm run lint` on every push. **Lint currently fails** (testing/*.js only), see KNOWN_ISSUES K-01 |
| Stale references | README, the AGENTS.md PR rule, the PR template and the `helix-sitemap.yaml` origin still name the **old site** `edscapstoneajay--ajayajju2412` |

## 3. Key knowledge (the facts that make the story right)

### Scheduling in EDS: two separate mechanisms
1. **Editor "Schedule Publish" plugin**
   - How: DA editor → Prepare menu → Schedule Publish; the queue is at da.live/apps/scheduler.
   - Needs the `prepare` config row **and** the site registration.
   - Uses the browser's time zone, to the minute.
   - **Auto-previews** the page when it is scheduled or rescheduled.
   - The run publishes **the current preview**, not later editor edits.
   - No scheduled unpublish.
   - Status: Tested 22 Oct, M0–M14.
2. **Admin schedule sheet `/.helix/crontab`**
   - Format: `when` + `command` rows, e.g. `at 12:55 pm on the 8th day of December in 2026` / `publish /path`.
   - UTC, 5-minute ticks.
   - Several commands per cell, one per line.
   - Supports `unpublish`.
   - **Only takes effect after the sheet is previewed** (POST preview `/.helix/crontab.json`).
   - The DA sheet JSON must include numeric `total`/`limit`/`offset`, or the preview returns 400 (Tested 8 Dec).
   - Runs show up in the audit log only as indexer/sitemap side effects.
   - Status: Tested 19 Oct and 8 Dec.

### Results of the four approaches
| | Manual editor | Ema (19 Oct) | Experience Workspace (22 Oct) | CX Enterprise Coworker (8 Dec) |
|---|---|---|---|---|
| Mechanism | Editor plugin | Crontab | Tried the crontab | Crontab |
| 5 tasks (publish, cancel, reschedule, bulk, publish + unpublish) | Bulk + unpublish not possible | **5/5** | **0**: no clock, sheet read errors, past date | **5/5** (verified by Ema) |
| Verifies its own results | Human | Yes (status + audit log) | n/a | **No**: status API and aem.live blocked |
| Attribution in the audit log | Explicit entries | As the user's account | n/a | As the user's account |

**Experience Workspace** is the assistant panel inside the da.live editor. **CX Enterprise Coworker** is a *separate* app at
`experience.adobe.com/#/@adobeacsinternal/coworker`. **Never mix them up.** The user corrected this on 8 Dec.

### Other tested findings (Part 7 of the deck)
- **Fragments** are fetched by the browser at view time. Scheduling a page does **not** preview or publish its fragment.
  - On live, a missing fragment shows as a yellow CTA button linking to a 404.
  - The page fixes itself once the fragment is live.
  - Browsers may keep the cached 404 for up to 2 h.
- **Images** added in the editor are copied to the media bus on preview, so they are reachable on live **before** the page
  is published. They **stay reachable after the page is unpublished**, and there is no way to remove them.
- **PDFs** have their own preview/publish lifecycle and a Prepare menu (Preflight, Unpublish, Schedule Publish). There is
  no scheduled unpublish and no expiry metadata.
- **Expiry-based unpublish** is not native in EDS. It needs automation: a register → crontab rows or the admin API.
- **Snapshots** can bundle a launch (Documented). Scheduling a snapshot is Unknown.
- The editor **Unpublish** removes both preview and live.

## 3b. Review feedback and terminology (10 Dec 2026), which reframes workstream A
> **Most important:** in this project, **"Request Publish" = the team's name for the scheduled publish and unpublish request work**
> (Schedule Publish dialog, the scheduler request list as the reviewer view, and the schedule sheet for unpublish requests). The user
> clarified this on 10 Dec (D-27). The aem.live approval plugin of the same name is a separate feature: it gets one footnote in the deck and is not part of this use case.
- The reviewers (named in `testing/scheduler/feedback-closure-matrix.md`) asked for:
  - the use case to be called **Request Publish**, starting with the business problem;
  - the author and reviewer UI, with screenshots;
  - **Coworker as the main AI option**, with Ema kept only as a developer view;
  - **Experience Workspace** (the business-user home) given more prominence, and **re-tested**;
  - Coworker tested in the **Sites Internal** org with page URLs;
  - less text per slide.
- **Official meaning (aem.live, Documented):** Request Publish is an **approval workflow**: the Request Publish plugin plus the Publish Requests Inbox, with Approve & Publish, Approve & Publish All, Reject Request, Resend and Withdraw.
  - It has **no date field**, and approval publishes immediately.
  - There is **no "Request Unpublish"**.
  - Its setup is in the Publish Requests Setup app: an email provider, approval rules, user roles, and write access to `/.da/publish-workflow-requests.json`.
- The **AEM agentic plugins** connector (registered in the Skills Editor) gives the Experience Workspace assistant these tools: `schedule_page_publish`, `get_schedule`, `cancel_page_publish`, plus the Request Publish tools. This probably explains the 22 Oct failure, which is now **historical** and needs a retest.
- Our site on 10 Dec: Request Publish **not set up**; connector not visible; Schedule Publish enabled.
- The deck was rebuilt on 10 Dec around this (26 slides). See `testing/scheduler/request-publish-revamp-report.md`.

## 3c. Scheduled unpublish (verified 21 Dec 2026)
Only the schedule sheet `/.helix/crontab` (or external automation calling the admin API) can unpublish at a set time.
- **Schedule Publish:** publish-only. The plugin payload has no action field, and the `adobe/helix-snapshot-scheduler` worker only POSTs to live or snapshot.
- **Experience Workspace assistant:** tools are publish-only.
- **Coworker and Ema:** used the sheet.

Immediate unpublish of a live page (22 Dec):
- The scheduler: **no**. Delete only cancels a pending request.
- Experience Workspace editor: **yes** (Prepare → Unpublish).
- Experience Workspace assistant: no tool.
- Coworker: reported a tool, not tested.
- Ema: admin API possible but not used (P-01).

This is on summary deck slide 3 ("Publish and unpublish results").

## 4. Current state and next step
- Every scheduling test is **complete**. The 8 Dec Coworker test passed 5/5. Its cleanup is verified: the crontab is back
  to the 5 Oct rows, and 6 test pages stay live by decision.
- SUPERSEDED (10 Dec): the 30-slide 8 Dec deck. It is archived in `testing/scheduler/archive/`.
- **The deck is now the 26-slide Request Publish version** (10 Dec), talk time 15:00. It is not visually checked or committed.
- Open: Request Publish setup (for the author and approver screenshots), the Experience Workspace assistant retest
  (connector), and Coworker in Sites Internal (access). See HANDOVER.md.
- **Next action:** the user reviews slides 13–14 and decides whether to trim the talk time (now 17:45, target 15 min).
  Then commit on a branch (not straight to main) and open a PR. See HANDOVER.md.

## 5. Important files
| Path | Role |
|---|---|
| `testing/scheduler/demo-progress.md` | **Primary scheduling log**: test IDs M*, A*, B*, X*, W*, CW*; capability register |
| `testing/scheduler/deck-build.js` | Builds the deck (pptxgenjs). Run: `npm i --prefix /tmp/deckbuild pptxgenjs@3`, then `NODE_PATH=/tmp/deckbuild/node_modules node testing/scheduler/deck-build.js` |
| `testing/scheduler/Scheduled-Publishing-EDS.pptx` | The single deliverable deck (no version suffix) |
| `testing/scheduler/phase6-workspace-superprompt.md` | The 22 Oct Experience Workspace prompt and page mapping (W1–W5) |
| `testing/scheduler/phase6b-workspace-prompt.md` | The 8 Dec CX Enterprise Coworker prompt. The file name says "workspace" for historical reasons; the content is for Coworker |
| `testing/scheduler/evidence/` | Screenshots (deck figures; CW-* added 8 Dec) |
| `testing/scheduler/scheduler-test-log-2026-10-19.xlsx` | Ema's 19 Oct evidence workbook |
| `testing/scheduler/deck-draft.md`, `presentation-pack.md` | Older working drafts (22 Oct). **Not updated with Coworker** |
| `testing/forms/*` | The Forms POC: log, SOP, decks, capability matrices, prompts, evidence |
| `scripts/scripts.js` | Site JS: auto-blocks for `/fragments/` (l.80+) and `/widgets/` (l.56), decorateButtons (l.110) |
| `scripts/aem.js` | Vendored. **Never edit** (AGENTS.md) |
| `AGENTS.md` / `CLAUDE.md` | Agent rules. CLAUDE.md just points to AGENTS.md |

## 6. Linked memory
Requirements → REQUIREMENTS.md · architecture → ARCHITECTURE.md · decisions → DECISIONS.md · issues → KNOWN_ISSUES.md ·
failures → FAILED_ATTEMPTS.md · rules → USER_PREFERENCES.md · work → TASK_BACKLOG.md / IMPLEMENTATION_STATUS.md ·
git → REPOSITORY_STATE.md · next step → HANDOVER.md.
