# Requirements

Source: the user's requests as recorded in the logs and the 8 Dec session. **[U]** = stated by the user · **[A]** = inferred by the AI.

## R-A Scheduled publishing workstream
| ID | Requirement | Status |
|---|---|---|
| R-A1 | Show manual scheduling (editor plugin, no Ema): enable, schedule, reschedule, cancel, verify [U] | Done 22 Oct (M0–M14) |
| R-A2 | Show Ema-assisted scheduling (5 tasks) [U] | Done 19 Oct (T1–T5), reviewed 22 Oct |
| R-A3 | What happens to assets when a page is unpublished [U] | Done (B5) |
| R-A4 | Does a scheduled page publish also publish its assets and fragments [U] | Done (Scenarios A, B, C) |
| R-A5 | Automatic asset unpublish from expiry metadata [U] | Concluded: not native (Phase 5) |
| R-A6 | Experience Workspace: can it do the same? [U] | Done 22 Oct: unsuccessful in our environment |
| R-A6b | **CX Enterprise Coworker: do the same tasks as manual and Ema, and test** [U, 8 Dec: "recollect all we did before in manual and ema so we can do the same in coworker and test"] | **Done 8 Dec: 5/5** |
| R-A7 | AEM vs EDS comparison [U] | In the deck (Part 7). Checklist item in demo-progress.md still unticked (paperwork) |
| R-A8 | ONE deck with speaker notes, screenshots, demo script; Adobe default style; 15 min; slides + live links [U] | Deck updated 8 Dec; needs review |
| R-A9 | Label every capability Documented / Tested / Unsupported / Unknown; no claims without evidence [U] | Ongoing rule |
| R-A10 | Don't copy aem.live / bbird docs into deliverables; link to them [U] | Ongoing rule |
| R-A11 | Add Coworker to the deck [U, 8 Dec] | Done, not reviewed |

## R-B Forms POC (see testing/forms/forms-progress.md)
| ID | Requirement | Status |
|---|---|---|
| R-B1 | Form A by hand in DA; Form B by Ema; different business use cases; fair comparison [U] | Done |
| R-B2 | Deliverables: 2 working forms, live demo, comparison, screenshots, test results, a deck, SOP, script [U] | Done |
| R-B3 | Save submissions to OneDrive without paid AEM Forms [U] | Done (Power Automate) |
| R-B4 | Advanced capabilities (steps, review, patterns, conditional) as a separate form [U] | Tests 1–3 live. Test 4 local, needs a Sync push / approval |
| R-B5 | Experience Workspace forms test (blind + guided) [U] | Done 11 Nov |
| R-B6 | Show-and-tell: open links only, nothing typed live [U] | Deck done 16 Nov |

## R-C Memory and continuity (8 Dec)
| ID | Requirement | Status |
|---|---|---|
| R-C1 | Persistent `.ai-memory/` system with archive, context, decisions, status, handover, resume prompt [U] | Done 8 Dec |
| R-C2 | Don't commit or push automatically; give the exact git commands [U] | Followed |
| R-C3 | Keep sensitive archives out of git while the repo is public [U] | CONVERSATION_HISTORY.md gitignored |

## Non-functional
- Never break the shared environment. Preview only. Ask before changes [U].
- Beginner-friendly, one step at a time [U].
- Evidence-backed claims, with times in IST and UTC for scheduling [U].

## R-D Review feedback (10 Dec 2026): Request Publish revamp
The full list, with its status, is in `testing/scheduler/feedback-closure-matrix.md` (28 items).
Key requirements:
- "Request Publish | …" headings;
- business problem first;
- setup and docs links;
- author and reviewer UI screenshots;
- 2–3 sample prompts;
- Coworker as the main AI option (Sites Internal, page URLs);
- Ema as the developer view only;
- Experience Workspace prominent and retested;
- less text per slide;
- an evidence register.
