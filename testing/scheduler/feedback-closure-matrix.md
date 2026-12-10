# Review feedback: closure matrix

Deck: `Scheduled-Publishing-EDS.pptx` (rebuilt 10 Dec 2026, 26 slides: 17 main + 9 appendix).
The previous version is kept in `archive/`.

> **Update, 10 Dec (later):** the user clarified that in this deck **"Request Publish" is the team's name for the scheduled publish and
> unpublish request work** (Schedule Publish, the scheduler and the schedule sheet). Mohit chose the name because the team raises requests.
> It is *not* the separate aem.live approval plugin of the same name. The deck was reframed. Rows below have been updated accordingly.
 Status: **Done**, **Done (documented)** (from the docs, not tested here), **Partly done**, **Pending**, **Blocked**.

| # | From | Requirement | Action taken | Slide(s) | Evidence | Status | Remaining dependency |
|---|---|---|---|---|---|---|---|
| 1 | Mohit | Clear use-case heading on every slide | Every title is "Request Publish \| <topic>", including the appendix | 1–26 | Build check | Done | — |
| 2 | Mohit | Start with the use case and business problem | New slide 2 (launch, approval, expiry, coordination) | 2 | — | Done | — |
| 3 | Mohit | Focus on Request Publish, not Ema vs manual | Ema vs manual slides removed; story = approval + timing + unpublish | 3–11 | — | Done | — |
| 4 | Mohit | 2–3 sample prompts for publish and unpublish | 3 prompts (publish, unpublish, campaign window) + documented assistant prompts, each labelled | 14 | Register CW-01…05, DR-06 | Partly done | Exact page-URL wording to retest (CW-10) |
| 5 | Mohit | Project-level setup? | Setup table: Schedule Publish, Request Publish, timed unpublish, assistant connector; status on our site | 5 | DR-04, CF-01…05 | Done | — |
| 6 | Mohit | aem.live documentation links | Clickable links on slides 3, 5, 7, 8, 11, 12, 15, 16, A1 (9 URLs, all 200 on 10 Dec) | multiple | Link check | Done | — |
| 7 | Mohit | Prerequisites only, no full setup on slides | Short table; details in speaker notes | 5 | — | Done | — |
| 8 | Mohit | Use the term "Request Publish" | Use-case name for scheduled publish/unpublish requests; exact UI labels for each action; one footnote that aem.live also has a separate approval plugin of that name | 1–26, 3 | — | Done | — |
| 9 | Mohit | Cover publishing and unpublishing | Slides 6, 9–11, 13–15 | 6, 11 | AU-06, PG-02 | Done | — |
| 10 | Mohit | Less content per slide | 1 message per slide; dense slides split (author ×2, run vs cancel, unpublish) | all | Fit check: no warnings | Done | Visual review by the user (not rendered here) |
| 11 | Mohit | Split dense slides or use progressive reveal | Split. Animations are not possible with the deck tool used | 6–10 | — | Done (split) | — |
| 12 | Mohit | Test scheduled publish/unpublish with Coworker | 5 tasks tested 8 Dec | 13, A5 | CW-01…08 | Done | Sites Internal retest (#23) |
| 13 | Mohit | Replace Ema with Coworker as the main AI option | Coworker slide 13; Ema moved to appendix A3 as the developer view | 13, A3 | — | Done | — |
| 14 | Mohit | How an author raises a publish / unpublish request in the UI | Slide 6 (publish request + Unpublish now, real UI, numbered callouts); slide 7 (unpublish request in the schedule sheet, real UI) | 6, 7 | AU-01…09 | Done | — |
| 15 | Mohit | Screenshot of the author UI | Real screenshots with callouts: Prepare menu, Schedule Publish dialog, schedule sheet | 6, 7 | M3, M5, E1 | Done | — |
| 16 | Mohit | Screenshot of the reviewer UI | Real scheduler request list with callouts (Publishes on, Requested by, Open, Delete); states that there is no approve step | 8, 10 | RV-01…05, figs. 10, 13, 14 | Done | — |
| 17 | Mohit | Product UI and workflow over prompts | UI slides 6–11 come before AI slides 12–14 | 6–14 | — | Done | — |
| 18 | Abhishek | Business users use Experience Workspace, not Ema | Slide 12 positions Experience Workspace as the business-user home | 12 | — | Done | — |
| 19 | Abhishek | Audience difference Experience Workspace vs Ema | Audience note on A3; Q&A note on slide 17 | A3, 17 | — | Done | — |
| 20 | Abhishek | Give Experience Workspace more prominence | Dedicated slide 12 + UI slides; Ema only in the appendix | 6–12 | — | Done | — |
| 21 | Abhishek | Retest the Workspace limitations | Old result marked **historical**. Docs now show assistant scheduling tools (agentic plugins). Retest scenarios EW-01…11 prepared | 12, A4 | DR-06, CF-04 | **Pending** | Register the connector (config change, needs approval), then retest |
| 22 | Abhishek | Don't rely on old findings | Every old finding re-labelled; asset findings re-checked 10 Dec; PDF claim corrected | 12, 15, A6 | §8 of the register | Done | — |
| 23 | Abhishek | Test Coworker in Sites Internal | The user confirmed (10 Dec) that the Coworker test already done counts. It ran in the Adobe ACS Internal org on 8 Dec. Optional prompts kept | 13 | CW-01…09 | Done (per user) | Optional: repeat in Sites Internal if Abhishek insists |
| 24 | Abhishek | Coworker test using a page URL | 8 Dec test used page paths; ready-made full-URL prompts on slide 14 and in the retest pack | 14 | CW-01…05, CW-10 | Done (paths) / optional (full URLs) | — |
| 25 | Abhishek | Add the Coworker findings and POV | Slide 13 + A5 | 13, A5 | CW-01…08 | Done | Update after #23 |
| 26 | Abhishek | Update the deck to match actual results | Done for all results available on 10 Dec | all | Register | Done | — |
| 27 | Abhishek | Check whether Sites Internal access exists | Not needed per the user (10 Dec); access check prompt A0 kept in case | — | — | Closed (per user) | — |
| 28 | Both | Explain "5/5 tasks" | The 5 tasks are named on slide 13 | 13 | — | Done | — |
