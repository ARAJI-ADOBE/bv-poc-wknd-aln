# User preferences and standing instructions

Only rules the user actually expressed, with the date. **Follow all of them** unless the user changes them.

| ID | Rule | Since | Why (as given or recorded) |
|---|---|---|---|
| P-01 | **Only preview. Never publish to live** (no `/live/` calls), even if a request says "publish all". If the user asks to publish, check whether they mean a direct or a scheduled publish | 16 Oct 2026 | The user publishes through the scheduler. An interrupted run made 10 pages live by accident |
| P-02 | **One small step per turn.** Say what to click, type or verify, explain it simply, give the expected result, then **wait** for confirmation. If their UI differs, ask for a screenshot | 22 Oct 2026 | The user is an EDS beginner with little time |
| P-03 | Say **when to take screenshots and what to name them** (e.g. `CW-04-approved-times.png`) | 22 Oct 2026 | Evidence for the deck |
| P-04 | Label every capability **Documented / Tested / Unsupported / Unknown**. Never claim something works without docs or test evidence. Troubleshoot failures before moving on | 22 Oct 2026 | Credibility of the demo |
| P-05 | Keep the progress log (`testing/scheduler/demo-progress.md`, or `testing/forms/forms-progress.md`) **updated after each step** | 22 Oct 2026 | Traceability |
| P-06 | Final artifacts must **not copy** the aem.live / bbird schedule-publish docs. **Link** to them | 22 Oct 2026 | — |
| P-07 | Say **"Experience Workspace"** for the DA editor assistant. **Never "Coworker"** for it | 22 Oct 2026 | "Coworker" was a team nickname for it |
| P-07b | **CX Enterprise Coworker** (experience.adobe.com) is a different tool. Use its full name, and don't mix the two up | 8 Dec 2026 | The user corrected the AI: "it is this coworker, not experience workspace" |
| P-08 | **ONE deck**, file name with **no version suffix** (`Scheduled-Publishing-EDS.pptx`); Adobe default style (the template only ever arrived as text); 15 min; slides + live links; captions "Figure N: description" in slide order, with an index in appendix A10; **no test codes** in slide text or notes; **no "Prepared for" line** on the title slide; presenter name and email stay | 22 Oct 2026 | User review rounds |
| P-09 | **Rename .pptx files locally, never in the GitHub web editor** | 22 Oct 2026 | A web rename emptied the deck to 2 bytes |
| P-10 | Shared environment: **ask before changing pages, config or `main`** | 4 Nov 2026 | Other people use the site |
| P-11 | Forms: **never send a valid entry on Form A** in tests, because it posts to the user's OneDrive. In the show-and-tell, **don't open the DA contact page on screen** (it shows the flow URL); use the booking form | Nov 2026 | Privacy and safety |
| P-12 | Show-and-tell mode: open links only, nothing typed or built live | 16 Nov 2026 | — |
| P-13 | The user pushes code with **Sync** in the app. **Remind them to choose the branch** before syncing | Nov 2026 | The 16 Nov Sync landed on `main` without a PR |
| P-14 | Times: the user works in **IST** (UTC+05:30). Show scheduling times in IST and UTC | Oct 2026 (in the prompts) | — |
| P-15 | For POC meetings the user wants a **3–4 slide summary deck** ("like we did before"), with the full deck as backup | 10 Dec 2026 | Meeting format. No earlier 3–4 slide deck was found in the repo; ask whether the format should match something specific |

## Environment constraints (platform rules, not user preferences, but binding)
- The user has **no terminal**. Never tell them to run commands; do the work or explain what is blocked.
- Remote writes (DA, admin preview/publish, AEM author) need the user's **explicit request in the current message**.
- Don't commit or push unless the user asks. Don't store or accept pasted credentials.
- Don't delete files unless the request needs it (one command per deletion, full paths).

## Observed working style (not a rule, but useful)
- The user usually picks the option marked "(Recommended)" and shares screenshots instead of text.
- Prompts for other assistants should be **ready to paste** and pre-filled. On 8 Dec, a `[HH:MM]` placeholder was sent literally.
