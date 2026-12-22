# Project overview

## Purpose
A sandbox AEM Edge Delivery Services site (the WKND demo content) used to **test and demonstrate** platform capabilities
for internal stakeholders, then turn them into reusable knowledge: decks, SOPs and capability registers.

## Business objectives (as expressed in the logs)
1. **Scheduled publishing** (demo prepared for Fri 23 Oct 2026, extended 8 Dec 2026). Marketers need go-live and
   take-down at a set time without being online. The demo has 8 parts:
   1. Manual scheduling without Ema
   2. Ema-assisted scheduling
   3. Assets when a page is unpublished
   4. Whether a scheduled page publish also publishes assets and fragments
   5. Asset auto-unpublish from expiry metadata
   6. The Experience Workspace capability, extended with **CX Enterprise Coworker** on 8 Dec
   7. AEM vs EDS
   8. A knowledge artifact: **ONE deck** with speaker notes (no separate SOP or Express deck)

   Parts 3–5 were requested by two colleagues; their names are in the deck notes.
2. **Forms POC** (24 h, from 4 Nov 2026). Build two forms with different business use cases:
   - Form A: a contact form typed by hand in DA.
   - Form B: an adventure booking form made by Ema.

   Compare the two fairly, save submissions to OneDrive **without a paid AEM Forms licence**, and deliver a demo, deck,
   SOP and speaking script. This was extended with an advanced form and an Experience Workspace test, plus a
   show-and-tell deck.

## Stakeholders
- **The user/owner**: the presenter and site admin. Their name and email are on the deck title slides and in the logs;
  they are not repeated here.
- Colleagues who requested parts of the work are named in the deck speaker notes.
- The Adobe platform: DA, the admin API, the scheduler service, Experience Workspace, CX Enterprise Coworker.

## Scope boundaries
- **Preview only by the AI.** Live publishing is done by the user or by a schedule.
- Shared environment: ask before changing pages, config or `main`.
- Site code changes for the Forms POC live on branch `forms-poc` (not merged to `main`). The `main` branch has no form block.
