# Architecture and technical knowledge

Labels: **[Impl]** = present in the repo/system (checked 8 Dec 2026) · **[Doc]** = Adobe docs · **[Assumed]** / **[Unverified]**.

## Stack
- **AEM Edge Delivery Services** site based on `@adobe/aem-boilerplate` 1.3.0 [Impl, package.json].
- Plain JS (ES modules) and CSS, with **no build step**. Only devDependencies: eslint 8.57.1 with airbnb-base and the babel
  parser; stylelint 17.15.0 with config-standard [Impl].
- Node: CI uses `actions/setup-node@v6` with node-version **24**, although the step name says 20 [Impl, `.github/workflows/main.yaml`].
- No database, no server code, and no automated tests (`test/` doesn't exist) [Impl].

## Repository layout
| Path | Purpose |
|---|---|
| `blocks/` | 23 blocks: accordion, adventure-cards, adventure-meta, adventures-filter, breadcrumbs, cards, carousel, category-filter, columns, columns-featured, contributors, faq-sidebar, footer, fragment, header, hero, magazine-cards, members-only, quote, social-links, tabs, widget, writer-details. **No `form` block on main** (it exists only on branch `forms-poc`) |
| `scripts/aem.js` | Vendored EDS library. **Never edit** |
| `scripts/scripts.js` | Page decoration. `buildWidgetAutoBlocks` (l.56) turns `/widgets/` links into blocks. `buildAutoBlocks` (l.80) auto-loads `/fragments/` links as fragments. `decorateButtons` (l.110) skips links whose text equals their URL. `splitHomepageSections`, `applySectionMetadata`, then loadEager / loadLazy / loadDelayed |
| `scripts/consent-check.js`, `consented.js`, `magazine-sidebar.js`, `social-icons.js` | Site helpers |
| `styles/` | styles.css, brand.css, fonts.css, lazy-styles.css |
| `tools/importer/` | Migration import scripts (6 templates), parsers, transformers, `page-templates.json`, URL lists. `*.bundle.js` and `reports/` are gitignored |
| `helix-query.yaml` | Index config: `/us/en/adventures/**` and `/us/en/magazine/**` only. AGENTS.md says these yaml configs are "retired", but the files are present [Unverified which config is authoritative] |
| `helix-sitemap.yaml` | Sitemap built from the indexes. The **origin is the old host** (K-04) |
| `testing/` | Test logs, decks and evidence. Not served (`.hlxignore`: `testing/*`). Committed to git |
| `content` | Symlink to the local workspace content (excluded through `.git/info/exclude`, not in git) |
| `catalog/`, `migration-work/` | Migration-tool artifacts, mostly excluded from git (`.git/info/exclude`) |
| `stardust/` | Untracked folder holding only `.gitignore` (plugin set-up; see REPOSITORY_STATE) |
| `.agents/settings.json` | Enabled AI plugins (forms, stardust) |
| `.ai-memory/` | This memory system |

## Content and delivery model [Doc + Tested]
- Authors edit in **DA** (da.live). **Preview** copies content to `*.aem.page`, and **publish** copies the *preview* to `*.aem.live`.
- Images go to a content-addressed **media bus** (`media_<hash>`). They are shared by preview and live and can't be removed.
- PDF/SVG follow their own preview/publish lifecycle.
- Config lives in the admin service (admin.hlx.page / tools.aem.live), **not** in `fstab.yaml`. The content source comes only
  from the site configuration.
- The DA site config at `admin.da.live/config/araji-adobe/bv-poc-wknd-aln/` has a `prepare` sheet that enables Prepare →
  Schedule Publish.

## APIs used in the tests (read-only unless the user explicitly asked)
| API | Use | Notes |
|---|---|---|
| `GET https://admin.hlx.page/status/{org}/{site}/main/{path}` | Preview and live status, lastModified | Read-only. The main verification tool |
| `GET https://admin.hlx.page/log/{org}/{site}/main?from=…&to=…` | Audit log | About 1 min of ingestion lag. `since=` returned nothing; use `from`/`to` (ISO) |
| `POST https://admin.hlx.page/preview/{org}/{site}/main/{path}` | Preview (also activates the crontab) | Allowed for this project only when the user asks |
| `POST …/live/…` | Publish | **Never** used by the AI (P-01) |
| `GET/POST https://admin.da.live/source/{org}/{repo}/{path}` | DA source read/write | Writes only on the user's explicit request |
| `GET https://admin.da.live/config/{org}/{repo}/` | DA config | Read |
| `https://main--…aem.page/.helix/crontab.json` | Not a public JSON response (returned non-JSON on 8 Dec) | Use the DA source plus the status API instead |

## Authentication and authorization [Impl, platform]
- The AI never stores tokens. Credentials for DA, admin and git are injected by the platform when the user enables them in
  **Settings → Agent/LLM permissions**. Access can drop after a session restart.
- In this environment, Ema's own `git push` has no credentials. **The user pushes through the "Sync" button**, which commits to
  the current branch (that has been `main`).
- Audit-log actions by Ema and by CX Enterprise Coworker are attributed to **the user's Adobe account**.

## Forms POC architecture (branch `forms-poc`) [Impl on branch; not on main]
- The official EDS form block was extended with opt-in sheet columns: `pattern`, `error`, `conditional`, and the row types
  `type=step` and `type=review`. Thank-you and error messages; demo notice when there is no submit URL.
- Submission goes to a **Microsoft Power Automate** "When an HTTP request is received" flow, then to OneDrive Excel
  (`wknd-contact-submissions.xlsx`, Table2).
- The flow URL is typed into the DA page only (never in the repo or chat) <REDACTED: flow URL with signature, not stored>.
- Details: `testing/forms/SOP-Forms-DA-and-Ema.md`, `forms-progress.md`.

## Conventions (from AGENTS.md) [Impl]
- Scope CSS to `.blockname`. `-wrapper` / `-container` are section classes.
- `fragment/fragment.js` is the only import allowed across blocks; otherwise use `/scripts/`.
- Decorate defensively, because authors add and leave out cells.
- Look at the backend markup first (`curl localhost:3000/x.plain.html`).
- All committed files are served unless they are in `.hlxignore`.

## Security considerations
- The repo is **public**. No secrets in commits. The deck footer says "Adobe Confidential", although the files are public (K-05).
- Media-bus images are reachable by hash URL as soon as they are previewed, which is an embargo risk.
- Registering the scheduler created an admin API key (value not recorded).

## Technical debt
See KNOWN_ISSUES.md: lint failures in testing scripts, stale old-site references, the sitemap origin, local/remote divergence.
