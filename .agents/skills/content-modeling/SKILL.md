---
name: content-modeling
description: Use when changing Payload collections, fields, relationships, localization, migrations, or Contentful-to-Payload mapping in this repo.
---

# Content Modeling

Read `specs/content-model.md` first; it is the source of truth. Also respect the Option B and DAL rules in `specs/architecture.md`.

## Hard rules

- One document per entity. `contentfulId` is only for source matching; public identity is `key` (or `slug` on resources).
- Never join entities by translated labels.
- Default locale is `en-US`; `zh-CN` falls back to English. Never persist fallback as a translation. Use `fallbackLocale: false` for translation audits.
- Localize editorial fields; keep references, technical identifiers, and classification shared. Do not localize prices or infer currency from language.
- Follow route, redirect, and cutover rules in `specs/content-model.md`.
- UI and components must use the DAL in `cms/src/data/`; never query Payload directly.
- Keep legacy read-only compatibility fields read-only; do not build new behavior on them.

## Workflow

1. Edit collections under `cms/src/collections/` using helpers in `fields.ts`; register new collections in `index.ts`.
2. If the schema changes, create and apply a local D1 migration (with working `up` and `down`), then regenerate types:
   ```bash
   make cms-migrate-create
   make cms-migrate
   make cms-types
   ```
3. If Contentful mapping changes, update `cms/scripts/contentful-model.mjs` and `specs/content-model.md`.
4. Keep fixtures/tests in sync and verify:
   ```bash
   make cms-lint
   make test
   cd cms && node --import tsx ../tests/cms-locales.mjs
   ```
   Run `make cms-build` when build or runtime behavior changes.

## Do not

- Edit `cms/src/payload-types.ts` by hand.
- Run imports or migrations against remote D1 without explicit approval.
- Commit secrets or edit `.secrets/.env.*` in git.
