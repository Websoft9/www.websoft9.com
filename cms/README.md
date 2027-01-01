# Websoft9 CMS

Payload 4 (Cloudflare-native) backend for the Websoft9 website:

- **Runtime**: Cloudflare Workers via `@opennextjs/cloudflare`
- **Database**: Cloudflare D1 (`@payloadcms/db-d1-sqlite`, SQLite)
- **Media**: Cloudflare R2 (`@payloadcms/storage-r2`); production public URLs use the R2 custom domain from `MEDIA_PUBLIC_URL`, with `/api/media/file/**` as a direct streaming fallback
- **Environments**: local dev (local D1/R2 via Wrangler) and production (`pro` on Cloudflare, deployed by CI)

## Local development

```bash
make connector NAME=cms     # Create .secrets/.env.cms and fill in values
make cms-install
make cms-dev                # Start Payload on the first free port from 9001, listening on 0.0.0.0
```

`make cms-dev` syncs `.secrets/.env.cms` to `cms/.dev.vars` and uses Wrangler's local D1/R2 bindings (`.wrangler/state`). No PostgreSQL or Docker is used.

After changing collections, create and apply local migrations:

```bash
make cms-migrate-create
make cms-migrate
make cms-types
```

Useful local commands: `make cms-build`, `make cms-preview`, `make cms-lint`.

## shadcnblocks MCP

The repository-level `opencode.json` starts the shadcn MCP server with its working directory set to `cms/`. `cms/components.json` configures the `@shadcnblocks` registry, so MCP clients can search and inspect shadcnblocks items from this project. Free blocks need no credentials; pro blocks require setting `SHADCNBLOCKS_API_KEY` and adding the registry authorization header in `cms/components.json`.

## Import the historical Contentful snapshot (local D1 only)

Run from `cms/` with dependencies installed and the multilingual schema already present:

```bash
npm run contentful:import -- --plan
npm run contentful:import -- --apply
npm run contentful:import -- --verify
```

The default input is `../contentful/2026-12-12/export.json`. An optional second argument selects another export with the same model. Planning checks source IDs and relationships offline. All modes write the review report to `.wrangler/contentful-review.json`. The importer has no Gatsby, Contentful API or production database dependency.

Back up local D1 and avoid concurrent editing before applying. This is a one-time seed, not a sync. It creates missing source IDs with translations, then resolves references in order. It uses Payload's database adapter for bulk writes, bypassing document hooks, validation and version history. Writes are batched without a global transaction. Existing keys owned by another source ID stop the import. Re-running can resume missing links on unedited first-pass documents. Verification reads the mapped data and relationships through Payload, checks foreign keys and loads the homepage in both languages. Investigate mismatches before editing; restore the backup to undo an import.

Review the report before any public release. Shared fields prefer the English source, and missing translations remain eligible for fallback. Service prices await explicit currencies and markets. The importer keeps original asset URLs. The following local operations populate R2 and prepare editorial changes separately.

## Public site and local editorial operations

`/` serves the default English site; Chinese lives under `/zh`, and future languages use `/<language>` such as `/fr`. `src/proxy.ts` rewrites unprefixed English paths to the internal `en` route and redirects legacy `/en-US` and `/zh-CN` prefixes. The site has explicit route components under `src/app/(site)/[lang]/`, UI dictionary, Deckplane theme and shared components under `src/components/site/`. Historical URL shapes redirect through the `[...path]` compatibility route; legacy Page/Section content is read-only. Payload supplies `site-settings` and `homepage` globals plus domain/content collections, while page structure and marketing composition stay in code (`src/data/site-copy.ts` provides bilingual fallback copy). The two demo pages remain available separately. Run `make cms-build` and `make cms-start` from the repository root, or start the built application on loopback from `cms/` with `node --env-file=.dev.vars node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port 9124`. Set `SITE_URL` to the new site's absolute origin to emit canonical and language alternates. Public DAL reads are cached by parameters for 120 seconds. Admin workflows and APIs remain uncached by the site DAL.

Apply the editorial/media migration before running these commands in `cms/`. Back up local D1 first. The seed scripts target Wrangler's local `dev` bindings and the pinned December 12 export. Keep the D1 and R2 state together.

```bash
npm run media:cache
npm run media:store
npm run content:review
npm run contentful:import -- --verify
node --import tsx ../tests/site-routes.mjs
```

- `media:cache` needs curl and Sharp. It downloads allowlisted structured images and inline Markdown images, converts them to WebP, limits logos to 448 px and other images to 1440 px, and records dimensions in `.wrangler/images/manifest.json`. Rows without dimensions are unavailable; rerun to retry. Videos and linked downloads stay external.
- `media:store` writes the optimized versions to local R2 and creates media records matched by source URL. Existing localized asset file selections take priority. These are local bulk operations outside the request-level version hooks.
- `content:review` seeds English and Chinese copy, classifies Outline and FFmpeg, and creates individual review entries with the source evidence. It guards updates against the original source value. Localized introductions are adaptations; some long articles have English summaries pending review. Re-running the seed leaves changed text alone and flags differences in `.wrangler/editorial-report.json`. Run snapshot verification before editing: later legitimate changes can cause mismatches.
- Open `/admin/collections/content-reviews` with an authenticated CMS user. Review the linked record, check the source and proposed wording, and record a decision. Closing an issue requires a decision note. The optional **Apply Article** checkbox on an approved resource body translation replaces that locale's body. Other proposals, classification changes, pricing and specifications are resolved on their linked documents. The queue does not gate general publication or impose two-person review.
- The HTTP test expects a running local build on `SITE_PORT` (default `9124`). `make test` runs snapshot tests without HTTP. `node --import tsx ../tests/cms-locales.mjs` tests migrations, localized content, approval permissions and rollback on disposable D1.

### Optional offline translation proposals

The translation helper processes only Markdown text nodes, keeping links and code outside translation. It requires Python 3, `ctranslate2==4.9.3`, `sentencepiece==0.2.3` and the [Argos zh-en 1.9 package](https://argos-net.com/v1/translate-zh_en-1_9.argosmodel) with the SHA-256 pinned in `scripts/translate.py`. Store model files outside the repository. The app does not depend on Python or the translation model at runtime.

```bash
node scripts/article-drafts.mjs /path/to/translate-zh_en-1_9.argosmodel
node scripts/article-drafts.mjs --store
```

`--store` fills empty proposals on open English article reviews or replaces the seed's English summary proposals with full drafts. It leaves public articles untouched. Review names, formatting, technical accuracy and omitted passages before approval.

## Frontend demo pages (Option B)

The Next.js frontend in `src/app/(frontend)` shares the same Worker as Payload:

- `/demo-a`: static page (SSG, `dynamic = 'force-static'`), generated at build time.
- `/demo-b`: ISR page (`revalidate = 60`) that aggregates Payload `products` through the Local API and a demo external source via the data-access layer in `src/data/`.
- `/`: links to both demo pages and the Payload admin panel.

The Payload adapter in `src/data/sources/payload-products.ts` uses `getPayload({ config })` directly inside server components. Add new upstream systems as adapters under `src/data/sources/` and merge them in `src/data/catalog.ts`; UI components should import from the DAL instead of Payload directly.

`make cms-start` serves the production build (run `make cms-build` first) on the first free port starting at 9001, listening on `0.0.0.0`. Stop it with `Ctrl+C`. For a public-network preview, ensure the host firewall/security group allows the chosen port.

## Production (`pro` via CI)

Production Worker name, D1 and R2 bindings are configured in `wrangler.jsonc` under `env.pro`.
The Worker caches anonymous, query-free HTML and redirects for all pages by default, excluding `/admin`, `/api`, `/_next` and `/cdn-cgi`, for 300 seconds per Cloudflare data center. Set `vars.PUBLIC_HTML_CACHE_TTL` to tune the TTL (`0` disables caching, maximum 86400) and `vars.PUBLIC_HTML_CACHE_EXCLUDE` to add comma-separated path prefixes that opt out. To verify it, make two `GET` requests to the same URL from the same location with `Accept: text/html` and no cookies: `X-HTML-Cache` should go from `MISS` to `HIT` on a cold cache. Query strings, authenticated requests and Next.js router requests show `BYPASS`. `next start` does not exercise the Worker cache; use the Wrangler preview for local checks.
Deployment runs in GitHub Actions (`.github/workflows/cms_deploy.yml`) on `workflow_dispatch` or pushes to `main` under `cms/`.

One-time Cloudflare setup (Worker, D1, R2 are created manually before the first CI deploy):

1. In Cloudflare Dashboard → Workers & Pages → Create Worker, create the production Worker (for example `websoft9-cms-pro`), then put its exact name into `wrangler.jsonc` at `env.pro.name` (replace `REPLACE-WITH-PRO-WORKER-NAME`). A Worker has no numeric ID; the name is the identifier.
2. Create D1 and fill its `database_id` into `wrangler.jsonc` under `env.pro.d1_databases[0]`:
   ```bash
   cd cms
   npx wrangler login
   npx wrangler d1 create websoft9-cms-pro
   ```
   Then replace `REPLACE_WITH_PRO_D1_DATABASE_ID` with the returned id.
3. Create R2 and fill its bucket name under `env.pro.r2_buckets[0]` (or use an existing bucket with a Payload collection prefix):
   ```bash
   npx wrangler r2 bucket create websoft9-cms-pro-media
   ```
   Attach the R2 custom domain (currently `https://assets.mainsite.websoft9.com`) to the bucket and set the same origin in `env.pro.vars.MEDIA_PUBLIC_URL`. Public media URLs then bypass the Worker; `/api/media/file/**` remains a direct streaming fallback for local development and legacy URLs.
4. Add the custom domain route (`cms.websoft9.com`) in `wrangler.jsonc` under `env.pro.routes` once the DNS zone is on Cloudflare, or add the domain in the Worker's Dashboard settings.
5. Add GitHub repository/environment secrets: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`. CI generates `PAYLOAD_SECRET` automatically on the first deploy and writes it to the Worker secret; later deploys keep the existing value.

`npm run deploy` builds and deploys the Worker with OpenNext first (so the Worker exists for Wrangler remote bindings), then applies remote D1 migrations.

For the one-time production content seed, add the repository secret `CMS_ADMIN_PASSWORD`, then run the manual **Seed CMS production data** workflow (`.github/workflows/cms_seed.yml`). It builds the local D1 snapshot from the tracked Contentful export, applies editorial review seeds, creates the admin user (`help@websoft9.cc` by default), and imports the data into production only when the production content tables are empty. Media optimization/R2 storage is a separate local operation; the imported content keeps its original external asset URLs. To set or reset the production admin password later, update `CMS_ADMIN_PASSWORD` and run **Update CMS admin password** (`.github/workflows/cms_admin.yml`).

Requirements:

- The Cloudflare API token needs Workers Scripts edit, D1 edit, and Workers R2 Storage edit permissions.
- `PAYLOAD_SECRET` is generated by CI on the first deploy if missing on the Worker; it is not needed as a GitHub secret.
- Replace `REPLACE_WITH_PRO_D1_DATABASE_ID` in `wrangler.jsonc` with the real production D1 id.
