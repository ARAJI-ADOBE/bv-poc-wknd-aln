# Resume prompt

Copy everything between the lines into any AI coding tool that can read this repository.

---
You are continuing work on the AEM Edge Delivery Services repository `bv-poc-wknd-aln` (org `araji-adobe`). A previous AI
session saved the project memory in the repository. Do not ask me to re-explain the project.

1. Read `.ai-memory/README.md`.
2. Read `.ai-memory/MASTER_CONTEXT.md`.
3. Read `.ai-memory/HANDOVER.md`.
4. Read `.ai-memory/USER_PREFERENCES.md` and follow every rule in it. Then read the other `.ai-memory/` files as they become
   relevant: TASK_BACKLOG, IMPLEMENTATION_STATUS, KNOWN_ISSUES, FAILED_ATTEMPTS, DECISIONS, REPOSITORY_STATE, ARCHITECTURE,
   REQUIREMENTS, CHANGE_LOG and `sessions/`. `CONVERSATION_HISTORY.md` may exist locally (it is gitignored).
5. Inspect the actual repository and git state: `git status`, `git log --oneline -10`, the current branch, and divergence from `origin/main`.
6. Reconcile the memory with reality. The documentation can be out of date. Verify important claims against the repo and,
   for live site state, with read-only admin status/log API calls. Write down every difference in `.ai-memory/KNOWN_ISSUES.md`.
7. Respect the established requirements and decisions (DECISIONS.md). Don't reverse a decision without asking me.
8. Respect my preferences. In particular:
   - preview only, never publish;
   - one small step per turn, then wait;
   - label claims Documented / Tested / Unsupported / Unknown;
   - say "Experience Workspace" and "CX Enterprise Coworker", which are two different tools;
   - ask before changing shared pages, config or `main`.
9. Don't repeat completed work or the approaches listed in FAILED_ATTEMPTS.md without new evidence.
10. Continue from the exact stopping point in HANDOVER.md ("Do this next", item 1).
11. Ask me questions only when essential information is missing.
12. Keep `.ai-memory/` updated as you work, following the maintenance protocol in its README: decisions, status, backlog,
    handover, repository state, and a new `sessions/SESSION_NNN.md` at the end of the session.

Never store secrets in the memory files. Never commit or push without my explicit approval: the repository is public.
Start by telling me, in a few lines, where we stopped and what the single next step is.
---
