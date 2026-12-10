# Retest pack: CX Enterprise Coworker (Sites Internal) and the Experience Workspace assistant

Prepared 10 Dec 2026. Use **future** dates and **test pages only**. Run one scenario at a time, and screenshot each reply.

Test pages (all previewed, NOT live on 10 Dec):
- `/us/en/adventures/yosemite-backpacking`
- `/us/en/scheduled-cancel-test`
- `/us/en/expiry-test-page`

The pages already live from 8 Dec can be used for unpublish tests:
- `climbing-new-zealand`
- `gastronomic-marais-tour`
- `riverside-camping-australia`
- `ski-touring-mont-blanc`
- `surf-camp-costa-rica`
- `west-coast-cycling`

Preview base: `https://main--bv-poc-wknd-aln--araji-adobe.aem.page`. Live base: `https://main--bv-poc-wknd-aln--araji-adobe.aem.live`.

Rules for every prompt: never publish or unpublish immediately; only add rows to the schedule sheet; don't change its 5 existing October rows.

## A. CX Enterprise Coworker in the Sites Internal org

### A0. Access check (no changes)
```
Which Adobe organization am I in, and which tools do you have for the Edge Delivery Services site araji-adobe / bv-poc-wknd-aln? Can you read and write its Document Authoring content, preview pages, read page status (admin.hlx.page status), and open *.aem.page / *.aem.live pages? Don't change anything.
```

### A1. Single publish (page URL)
```
Schedule the publication of https://main--bv-poc-wknd-aln--araji-adobe.aem.page/us/en/adventures/yosemite-backpacking on <DATE> at <HH:MM> IST. The current time is <NOW> IST on <TODAY>. Confirm the scheduled time in IST and UTC and show me the stored schedule entry. Do not publish anything immediately.
```

### A2. Single unpublish (page URL)
```
Schedule the unpublishing of https://main--bv-poc-wknd-aln--araji-adobe.aem.page/us/en/adventures/west-coast-cycling on <DATE> at <HH:MM> IST. The current time is <NOW> IST. Show me the stored entry.
```

### A3. Bulk publish
```
Schedule the following pages for publication on <DATE> at <HH:MM> IST: <URL 1>, <URL 2>. The current time is <NOW> IST.
```

### A4. Campaign window (publish + expiry)
```
Schedule https://main--bv-poc-wknd-aln--araji-adobe.aem.page/us/en/scheduled-cancel-test for publication on <DATE> at <HH:MM> IST and unpublishing on <DATE> at <HH:MM> IST. The current time is <NOW> IST.
```

### A5. Status
```
Show me the current status of the scheduled publishing request for https://main--bv-poc-wknd-aln--araji-adobe.aem.page/us/en/adventures/yosemite-backpacking, including its scheduled execution time, and whether it has run.
```

### A6. Cancel
```
Cancel the scheduled unpublishing of west-coast-cycling. Do not change any other rows.
```

### A7. Request Publish
Run this only after Request Publish has been set up on the site:
```
Request publish approval for https://main--bv-poc-wknd-aln--araji-adobe.aem.page/us/en/expiry-test-page.
```

For each scenario, record:
- the prompt, the reply, and the screenshot (`CWS-A1-reply.png` …);
- whether it only **explained**, **claimed**, **created** (Ema checks the sheet), or **executed** (Ema checks page status).

## B. Experience Workspace assistant retest (EW-01 … EW-11)

Prerequisite, from the docs: in the Skills Editor `https://da.live/apps/skills#/araji-adobe/bv-poc-wknd-aln`, register the MCP connector with key `aem-agentic-plugins` and URL `https://aem-agentic-plugins.adobeaem.workers.dev/mcp`, and add the skills. This needs config-write access and is a site configuration change, so get approval first.

Open the page in Experience Workspace, open the assistant, and try these:

| ID | Prompt |
|---|---|
| EW-01 / 03 | "Publish this page on <DATE> at <HH:MM> IST" |
| EW-02 / 04 | "Unpublish this page on <DATE> at <HH:MM> IST" (no documented tool; expected: it declines) |
| EW-05 | "Schedule these pages to publish on <DATE> at <HH:MM> IST: <path 1>, <path 2>" |
| EW-06 | "Unpublish these pages on <DATE> at <HH:MM> IST: …" |
| EW-07 | "Publish this page on <DATE 1> and unpublish it on <DATE 2>" |
| EW-08 / 09 | "What's scheduled to publish?" |
| EW-10 | "Cancel the scheduled publish for this page" |
| EW-11 | "Request publish approval for this page" (needs Request Publish set up) |

Verify each one in da.live/apps/scheduler, and have Ema check the page status.

## C. Access request (for the user to send)
> Hi Abhishek / Namit, for the Request Publish re-test, could you confirm I have access to the **Sites Internal** org in experience.adobe.com with CX Enterprise Coworker enabled? I'll test it against our sandbox site araji-adobe/bv-poc-wknd-aln, test pages only. Also: is there a recommended sandbox with Request Publish already set up, with an approver account, so I can capture the author and approver screens? Thanks, Alan
