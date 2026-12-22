# .ai-memory: persistent project memory

This folder is the project's long-term memory. It does not depend on any AI tool, chat or session.
It was created on **8 Dec 2026** (session 001) from the conversation that was still accessible, the working logs in
`testing/`, the assistant's saved notes, and a direct inspection of the repository.

> It is **not served** on the website (`.hlxignore` ignores dot-folders and `*.md`), and it doesn't affect the build,
> lint or deploy. `CONVERSATION_HISTORY.md` is **gitignored** because the GitHub repo is public (see `REPOSITORY_STATE.md`).

## Read in this order

| # | File | What it is for |
|---|---|---|
| 1 | [MASTER_CONTEXT.md](MASTER_CONTEXT.md) | A self-contained summary of the whole project. Start here |
| 2 | [HANDOVER.md](HANDOVER.md) | Exact stopping point, active task, what to do next |
| 3 | [USER_PREFERENCES.md](USER_PREFERENCES.md) | Rules the user set. **Must be followed** |
| 4 | [TASK_BACKLOG.md](TASK_BACKLOG.md) | Remaining work, with acceptance criteria |
| 5 | [IMPLEMENTATION_STATUS.md](IMPLEMENTATION_STATUS.md) | What is done, verified, partial or blocked |
| 6 | [KNOWN_ISSUES.md](KNOWN_ISSUES.md) | Open problems and risks |
| 7 | [FAILED_ATTEMPTS.md](FAILED_ATTEMPTS.md) | What didn't work. Don't repeat it without new evidence |
| 8 | [DECISIONS.md](DECISIONS.md) | Decisions, their reasons, and who approved them |
| 9 | [REPOSITORY_STATE.md](REPOSITORY_STATE.md) | The git and working-tree snapshot at handover |
| 10 | [PROJECT_OVERVIEW.md](PROJECT_OVERVIEW.md) · [ARCHITECTURE.md](ARCHITECTURE.md) · [REQUIREMENTS.md](REQUIREMENTS.md) | Background, architecture and requirements |
| 11 | [CHANGE_LOG.md](CHANGE_LOG.md) | Dated history of changes |
| 12 | [CONVERSATION_HISTORY.md](CONVERSATION_HISTORY.md) | Conversation archive (local only) |
| 13 | [sessions/](sessions/) | One record per session (`SESSION_NNN.md`) |
| 14 | [RESUME_PROMPT.md](RESUME_PROMPT.md) | The prompt to paste into the next AI tool |

The detailed evidence lives outside this folder and stays the primary record:
- `testing/scheduler/demo-progress.md`: the scheduled-publishing log, with every test ID
- `testing/forms/forms-progress.md`: the Forms POC log

These memory files summarise those logs and point to them. If the two disagree, check the repo or the live system
and fix whichever is wrong.

## Status labels used everywhere
- **Documented**: Adobe docs say so.
- **Tested**: proved on this site, with evidence.
- **Unsupported**: docs or tests show it doesn't work.
- **Unknown**: no evidence yet.

For work items:
- Completed + verified
- Completed, not verified
- Partial
- In progress
- Not started
- Blocked
- Deferred
- Needs user approval

## Maintenance protocol (every AI agent, every session)

### At the start of a session
1. Read MASTER_CONTEXT, HANDOVER and USER_PREFERENCES, plus any others the task needs.
2. Check the git state (`git status`, `git log -5`, the branch, and divergence from `origin/main`) and compare it with REPOSITORY_STATE.md.
3. Check the live state you depend on (for example, page status through the admin status API, read-only) before trusting the docs.
4. Write down any differences between the docs and reality in KNOWN_ISSUES.md, or fix the doc.

### During a session
- Add new decisions to DECISIONS.md (next free ID, who approved it).
- Add errors and their fixes to FAILED_ATTEMPTS.md / KNOWN_ISSUES.md.
- Add new user rules to USER_PREFERENCES.md, quoting the user. Never invent rules.
- Keep the detailed test log (`testing/.../*-progress.md`) up to date after every step, as the user asked.

### At the end of a session or milestone
1. Update MASTER_CONTEXT (only the parts that changed), IMPLEMENTATION_STATUS, TASK_BACKLOG and HANDOVER.
2. Refresh REPOSITORY_STATE.md.
3. Add a dated entry to CHANGE_LOG.md and create `sessions/SESSION_NNN.md`.
4. Append the session to CONVERSATION_HISTORY.md (local).
5. Name the exact next action in HANDOVER.md.

### Rules for editing memory
- Never delete history. Mark outdated statements **SUPERSEDED (date) → see …** and add the replacement.
- Never store secrets: passwords, tokens, API keys, flow or webhook URLs with signatures, cookies. Use `<REDACTED>`.
- Keep personal data out of tracked files. Say "the user" or "the owner". Names and emails already appear in the deck
  and logs; don't copy them into new tracked files.
- Never commit or push without the user's explicit approval. See REPOSITORY_STATE.md for the suggested commands.
