# Request Publish revamp: change summary and presentation readiness (10 Dec 2026)

> **Update, 10 Dec (later):** the user clarified that "Request Publish" = the team's name for our scheduled publish/unpublish request work.
> The deck was reframed:
> - slide 3 is now "Types of request";
> - slide 7 is "Author workflow: request an unpublish" (a real schedule sheet screenshot);
> - slide 8 is "Reviewer workflow: see and manage requests" (the real scheduler request list);
> - slide 10 uses the cancel evidence (figs. 13, 14);
> - the approval-plugin content was removed except one footnote.
>
> There are **no placeholders left**. The Coworker test is accepted as done (8 Dec). Still open: the Experience Workspace assistant retest
> (needs the connector) and the user's visual check. Sections below that mention the approval workflow or the Sites Internal blocker are superseded by this note.

## D. Change summary

**Deck:** `Scheduled-Publishing-EDS.pptx` was rebuilt by `deck-build.js`.
- Before: 30 slides. After: **26 slides** (17 main + 9 appendix).
- Talk time in the notes: **15:00**.
- Previous version: `archive/Scheduled-Publishing-EDS-2026-12-08-before-request-publish-revamp.pptx` (+ `archive/deck-build-2026-12-08.js`).

**New slides:**
| # | Title | Content |
|---|---|---|
| 2 | Business use case | The business problem |
| 3 | The building blocks | Product terms and a correction |
| 4 | How it works | Approval path and timing path |
| 5 | Setup and prerequisites | Setup, with status on our site |
| 6 | Author workflow: schedule & unpublish | Real UI, numbered callouts |
| 7 | Author workflow: request approval | Documented; screenshot pending |
| 8 | Reviewer workflow | Documented; screenshot pending |
| 11 | Unpublishing: now or at a set time | |
| 12 | Experience Workspace (business users) | |
| 14 | Sample prompts | |
| 15 | Page and asset behaviour | Matrix |
| A1 | Environment and documentation | |
| A3 | Developer view: Ema | With an audience caveat |

**Kept and shortened:**
- Slides 9–10: scheduled run publishes the preview; reschedule and cancel.
- Slide 13: Coworker, which is now the main AI option.
- Slide 16: Key findings.
- Appendices A2, A4–A9.

**Removed or merged:**
- The Ema setup and results slides, and "Manual vs Ema" → appendix A3.
- "Ema vs Experience Workspace" and "Four ways side by side" → replaced by slides 12 and 13.
- The three Part 7 investigation slides → merged into the matrix on slide 15.
- Old appendix logs → condensed.

**Corrected or updated findings:**
- **Terminology.** Request Publish is the approval workflow. It has no date field. There is no "Request Unpublish". Approval publishes immediately.
- **Experience Workspace.** "It cannot schedule" is now marked **historical (22 Oct)**. The docs now describe assistant scheduling tools through the AEM agentic plugins connector. The retest is pending.
- **PDF.** The earlier wording implied PDFs can't be unpublished. In fact, an immediate Unpublish is offered; what's missing is a timed unpublish.
- **Image after unpublish.** Re-checked 10 Dec: still served.
- **"5/5 tasks".** The five tasks are now named.

**What Experience Workspace supports today:**
| Capability | Status |
|---|---|
| Schedule Publish, reschedule, cancel, immediate Unpublish (UI) | Tested |
| Request Publish plugin and inbox | Documented |
| Assistant scheduling and Request Publish through the connector | Documented, not tested |
| Timed unpublish | Not in the UI or the assistant's documented tools |

**What CX Enterprise Coworker supports:**
- Tested 8 Dec in the Adobe ACS Internal org: all 5 scheduling tasks (publish, cancel, reschedule, bulk, publish + timed unpublish), done through the schedule sheet.
- It **cannot** read page status or the live site, so it can't verify go-live.
- Sites Internal and page-URL prompts: pending.

**Author and reviewer workflow:**
- The author UI for Schedule Publish and Unpublish is verified, with real screenshots.
- The Request Publish author dialog and the approver inbox are **documented only**. The sandbox site isn't set up for Request Publish (config check 10 Dec).

**Remaining limitations:**
- No reviewer screenshot.
- No Sites Internal access confirmed.
- No retest of the Workspace assistant yet.
- The deck was not rendered visually here (no PowerPoint/LibreOffice in this environment). A text-fit estimate found no overflow, and the file structure is valid.

## E. Presentation readiness

**Flow (15 min):**
| Slides | Topic | Time |
|---|---|---|
| 1–2 | Problem | 1:10 |
| 3–5 | Terms, how it works, setup | 2:30 |
| 6–8 | Author and reviewer UI | 2:40 |
| 9–11 | Run, cancel, unpublish | 2:25 |
| 12–14 | Experience Workspace, Coworker, prompts | 3:00 |
| 15–16 | Assets, findings | 2:00 |
| 17 | Q&A | 1:15 |

**Key talking points:**
1. Request Publish = approval. Schedule Publish = timing. Unpublish = now, or timed through the schedule sheet.
2. The scheduler publishes the **last preview**.
3. Business users stay in Experience Workspace. Its assistant is gaining scheduling tools, and we are re-testing it.
4. Coworker can drive timed publish and unpublish, but needs a second check for go-live.
5. Publish fragments first. Images outlive their page.

**Likely questions and evidence-based answers:**
| Question | Answer | Evidence |
|---|---|---|
| Can I approve a page for Friday 9 am? | Not in one step. Approval publishes immediately; schedule separately | DR-02 |
| Is there a Request Unpublish? | Not documented. Use Unpublish, or the schedule sheet for timed | DR-03 |
| Why no reviewer screenshot? | Request Publish isn't set up on the sandbox; it needs config + an approver | CF-01, RV-01 |
| Did Experience Workspace improve? | The docs now list scheduling tools; our retest is pending, and we won't repeat the October result as current | DR-06, A4 |
| Can Coworker unpublish on a schedule? | Yes, through the schedule sheet (tested 8 Dec) | CW-05 |
| Can Coworker confirm it worked? | No; status reads are blocked for it. We verified through the status API | CW-07 |
| Does unpublishing a page remove its images? | No (re-checked 10 Dec) | IM-03 |
| Who did it in the audit log? | The user's account; Coworker and Ema aren't distinguishable | — |

**Risks before the next review:**
1. Slides 7–8 still show placeholders. Mohit asked for real screens.
2. The Workspace assistant retest is pending. Abhishek asked for it explicitly.
3. Sites Internal access isn't confirmed.
4. The deck isn't visually checked.
5. The repo is public, while the deck footer says Adobe Confidential.

**To close 1–3** (each needs the user, or an approval for a site config change):
- (a) Set up Request Publish on the sandbox through the Publish Requests Setup app.
- (b) Register the agentic plugins connector.
- (c) Confirm Sites Internal access and run prompt A0.
