---
name: websoft9-page
description: Plan, prototype and review bilingual Websoft9 pages with Deckplane, optional shadcn MCP candidates and verified content integration after design approval.
---

Use for public website work in `cms/`. For an evaluation, give recommendations only. For a design request, deliver a working browser preview. Default to stopping at design review before changing persistent content or schema.

## Principles

- Design first, model later. Derive sections from visitor questions independently of the current database shape.
- Compose in code. Keep routes, section order, layout, interactions, visibility, formatting and metadata generation in JSX/TypeScript. Manage business facts and editable content at their authoritative source.
- Reuse when proven. Decide whether to share a UI pattern independently of whether to share its data.
- Prototype with fixtures. Publish only with verified data, approved copy and cleared assets.

## 1. Discovery

Read `specs/business-brief.md`, `specs/architecture.md`, `specs/content-model.md`, the bundled `websoft9-design` and `websoft9-marketing` skills, relevant routes, shared components, DAL and tests. Follow `cms/AGENTS.md` for framework guidance.

Establish the goal, audience and knowledge level, one primary action and destination, optional secondary link, route, locales, SEO intent, available content, length, form and brand constraints. Use supplied context first. State reversible assumptions; ask only for decisions that block progress. For existing pages, capture a baseline and identify regressions to avoid.

## 2. Composition

Before editing the page, present this brief and an ordered table in the conversation:

```text
Page / goal / audience / locales / SEO:
Primary CTA → destination; secondary link:
| # | Section | Visitor question | Evidence / fixture | Reference and access | Component / file | CTA |
Missing facts, assets and decisions:
Implementation files and acceptance checks:
```

Use one H1 and one primary action hierarchy. Choose only sections that answer a distinct visitor question. Examples: Hero for the promise, workflow or product preview for how it works, use cases or directory for fit, comparison or pricing for choice, customer proof for evidence, trust or FAQ for limits, CTA for the next step. Avoid repetitive actions. Keep shared navigation and footer consistent.

Check existing site components and Deckplane `/marketing/sections/` first. When shadcn MCP is available, use `get_project_registries` or `cms/components.json`, then `search_items_in_registries` by section and task. Inspect shortlisted patterns with `view_items_in_registries` and `get_item_examples_from_registries`. Record registry/item, type, useful pattern and adaptation. Mark inaccessible Pro items unverified. Without MCP or a match, use Deckplane, relevant reference sites or an original local design. Never block on registry access. Do not copy restricted code or add dependencies without approval and license/compatibility review.

## 3. Prototype

- Build a complete, interactive page under `cms/src/app/(site)/[lang]/`. Preserve the live route in production. Isolate drafts behind a development-only branch or protected preview, exclude them from indexing and shared caches, and verify the production response contains no fixture copy. Keep preview actions safe; never submit real forms during tests.
- Define typed display props first. Keep fixtures in the route's `_fixtures/`, unique sections in `_components/` and styles scoped. Pass props from the page or container. Read existing evidence through `cms/src/data/` when useful; keep presentation independent of storage. No writes, imports, migrations or new Globals at this stage.
- Prefer approved facts, existing CMS content and original company material. Mark working translations and illustrative placeholders in the preview or review notes. Omit unsupported claims. Never invent customers, quotes, endorsements, figures, certifications, dates or prices. Flag conflicting sources without silently choosing one.
- Use Websoft9 brand artwork and genuine project media. For external imagery, check Openverse MCP when available, verify the original source, creator, commercial and adaptation rights and attribution. When authorized, generate missing icons or illustrations; never fabricate documentary evidence. Provide localized alt text or empty alt for decoration and a graceful missing-media layout.
- Follow Deckplane semantic tokens, `@websoft9/ui`, marketing and product contexts, and existing navigation, language switching and metadata helpers. Prefer static pages where possible. Test long translations, missing data, keyboard interaction and real destinations.

## 4. Design review

Show working URLs and screenshots for `zh-CN` and `en-US` at 375 and 1440 px. Check light/dark treatments, one H1, overflow, focus, CTA paths, console and serious/critical axe findings. Iterate on hierarchy, copy, evidence, imagery and interaction. Report remaining gaps and what needs approval. Pause for explicit design approval unless the user has authorized end-to-end integration. Design approval alone does not authorize production writes or deployment.

## 5. Integration after approval

1. Review reuse: share Deckplane primitives, site layout, established domain cards and same-entity templates. Keep a first-use block local, compare needs on second use, consider extraction on third use or earlier for known multiple consumers. Prefer stable props or composition over page-specific boolean flags. Promote proven patterns to `cms/src/components/site/`. A shared component can receive different content; one fact can feed several presentations.
2. Check direct and indirect consumers before changing shared UI. Generate an impact list from imports and actual usage: component/export → routes → variants → tests. Note dynamic references and shared content keys separately. Avoid a manually synchronized page-by-component matrix. Run `make blocks` to refresh `docs/component-usage.md`; treat static results as a reading aid and verify dynamic references separately. Preview representative consumers with fixtures when useful.
3. Audit each field: meaning, owner, existing source, evidence/date/unit, localization, reuse, edit frequency, gaps and decision. Compute derived counts from source data. Keep UI labels in `ui.ts`, static intros and fallback copy in `site-copy.ts`. Prefer existing entities and semantic Globals over one Global per page. Use small structured arrays for dependent records; extract collections for independent identity, reuse or editorial lifecycle. Translation alone does not require database storage.
4. Follow `content-modeling` for necessary schema changes. Keep historical `pages` and `sections` read-only. Query via the DAL, preserve stable keys and locale fallback, and replace fixtures with verified props. Remove preview branches and unused fixtures or isolate them in tests. Preserve canonical URLs, alternates and legacy redirects.

## 6. Verification and handoff

Update `tests/site-routes.mjs` and `tests/smoke.sh` as appropriate. Run `make test`, `make cms-lint`, `npx tsc --noEmit` from `cms/`, and `make cms-build`. Test the running site, repeat browser checks from phase 4 and cover affected shared consumers. Report failures and unverified combinations by route and section.

Track progress in the conversation or PR: Planned → Prototype → Design approved → Integrated → Verified → Published. Mark Published only after an authorized, confirmed release.
