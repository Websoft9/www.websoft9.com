# Architecture

## Frontend/Backend Architecture Pattern: Option B

Option B (selected): a single full-stack Next.js + Payload application deployed as one Cloudflare Worker. Frontend pages and CMS backoffice share the same codebase, runtime, deployment, and origin.

```text
Browser
  └─ Cloudflare Worker (OpenNext)
       ├─ Next.js App Router frontend (SSG / ISR / SSR)
       ├─ Payload Admin + REST/GraphQL API (`/admin`, `/api`)
       └─ Server-side Data Access Layer (`cms/src/data/`)
            ├─ Payload Local API → D1 (SQLite) + R2 (media)
            └─ External source adapters (future ERP, registry, etc.)
```

- **Same-origin full-stack**: Payload runs inside the same Worker as the Next.js frontend. Server Components call Payload through its Local API (`getPayload({ config })`), with no HTTP round-trip or CORS between frontend and CMS. Payload's REST/GraphQL APIs remain available for Admin and external clients.
- **Data access layer (DAL)**: UI pages and components import domain functions from `cms/src/data/` (for example `getAppCatalog`) instead of calling Payload or upstream systems directly. Source adapters live in `cms/src/data/sources/`: the Payload adapter queries the `products` collection, and external adapters provide additional catalog data. Sources are merged in the DAL; on duplicate `key`, Payload CMS records override external records. Add new upstream systems as adapters under `sources/` and merge them in the DAL without changing UI.
- **Rendering modes**: choose per route:
  - **SSG** (`dynamic = "force-static"`, e.g. `/demo-a`): marketing/content pages generated at build time and served from Workers Assets/CDN.
  - **ISR** (`revalidate = 60`, e.g. `/demo-b`): CMS/data-driven catalog pages regenerated in the background.
  - **Dynamic/SSR**: Admin, APIs, and personalized or request-dependent pages.
- **Public HTML cache**: The Worker checks Cloudflare Cache API before OpenNext for anonymous, query-free document GET requests, by default on all pages except `/admin`, `/api`, `/_next` and `/cdn-cgi`. Successful HTML and redirects are cached per data center and deployment (`PUBLIC_HTML_CACHE_TTL`, default 300 seconds; `PUBLIC_HTML_CACHE_EXCLUDE` adds comma-separated path prefixes). Authenticated, preview, and Next.js router requests bypass the cache.
- **Data and media**: Cloudflare D1 (SQLite) through `@payloadcms/db-d1-sqlite`; Cloudflare R2 through `@payloadcms/storage-r2`. Production public media is served from the R2 custom domain (`MEDIA_PUBLIC_URL`, currently `https://assets.mainsite.websoft9.com`) to keep media traffic out of the Worker; `/api/media/file/**` remains as a direct streaming R2 fallback and for local development.
- **Deployment**: the frontend, CMS, and API deploy together as one Cloudflare Worker (`pro` via GitHub Actions `cms_deploy.yml`) with D1 migrations applied before release. Local development uses Wrangler local D1/R2 bindings (`make cms-dev`, `make cms-start`).
- **Site boundary**: Gatsby + Contentful in `source/` and Next.js + Payload in `cms/` are independently operated sites. The Payload seed reads a historical Contentful export offline. It never writes to Gatsby or requires Gatsby at runtime.
- **Page ownership**: public pages are route-specific React components composed in JSX. Page structure, section order, component relationships, layout and interaction stay in code. Payload supplies business facts, content assets, taxonomy, navigation and editable globals (site settings, homepage content, SEO defaults); it is not a generic page builder.

## Design system

Deckplane (`https://design.websoft9.com`, release manifest `0.1.0`) is the visual source of truth for the public site.

- Install and lock `@websoft9/styles`, `@websoft9/ui`, `@websoft9/components`, `@websoft9/brand` and `@fontsource-variable/inter` in `cms/`. Import Inter before `@websoft9/styles/theme.css` once in the public layout.
- Set `data-w9="marketing"` for public marketing surfaces and `data-theme="light|dark"` at the document root. Product previews inside marketing pages keep their own `data-w9="product"` context.
- Use semantic tokens (`--w9-color-*`, `--w9-space-*`, type and radius tokens) instead of hard-coded visual values. Use `@websoft9/ui` controls and `@websoft9/components` for product views.
- Marketing sections are not distributed as packages. Adapt the Deckplane section guidance and reference markup into local components under `cms/src/components/`; keep page composition in route files.
- Use the bundled `websoft9-design` and `websoft9-marketing` skills. Match installed package versions to the target `release-manifest.json` and report unverified checks.

## Tech Stack

- **Target stack (Option B)**: Next.js 16 App Router (React 19), TypeScript, Payload CMS 4, Payload Local API, Deckplane design system, CSS Modules/global CSS
- **Cloudflare runtime**: Workers (OpenNext), D1, R2
- **Legacy frontend (migrating)**: Gatsby 4 (React 17), Material UI, styled-components, `gatsby-source-contentful`, `gatsby-plugin-react-i18next`
- **i18n**: [Multilingual content model](content-model.md) with Payload localization (`en-US` default, `zh-CN`). Public URLs use language-family codes: default English is unprefixed (`/`, `/apps`), Chinese is `/zh/...`, and future languages use `/<code>/...` such as `/fr`. The root `/` may select `/zh` from Cloudflare visitor country for Chinese-speaking regions and otherwise serves English; deep links keep the default unprefixed English URL. Internal route files map short codes to Payload locale keys; legacy `/en-US`/`/zh-CN` URLs redirect. Legacy UI text remains in `source/locales/{en-US,zh-CN}`
- **Deployment**: GitHub Actions for Cloudflare Workers (`cms_deploy.yml`); legacy Gatsby static builds remain deployable via existing Pages workflows until cutover

## Layout

- `cms/`: Option B full-stack application (Payload 4 + Next.js 16 on Cloudflare Workers)
  - `src/app/(frontend)/`: locale redirect at `/`, `/demo-a` SSG and `/demo-b` ISR
  - `src/app/(site)/[lang]/`: public bilingual route pages; `page.tsx` is the homepage, explicit route folders own static, list and detail pages, and `[...path]` is a redirect-only compatibility fallback for historical URL shapes; public DAL queries cached for 120 seconds by locale, filters and projection
  - `src/components/`: local UI composition (site shell, marketing sections, domain cards and detail sections) built on Deckplane tokens and controls
  - `src/app/(payload)/`: Payload Admin, REST/GraphQL routes, and Payload layout
  - `src/collections/`: Payload collections (users, media, catalogs, products, services, resources, directory and publishing entities)
  - `src/data/`: public DAL (`site.ts`), routes (`routes.ts`), UI dictionary (`ui.ts`) and demo source adapters
  - `src/migrations/`: D1 database migrations
  - `payload.config.ts`: Payload configuration (D1, R2, localization, collections)
- `source/`: legacy Gatsby site and static assets
  - `src/pages/`: static pages (home, about, contact, pricing, resources, services, solutions, partners, download, demo, ticket, etc.)
  - `src/templates/`: Contentful-driven templates (app catalog/center/detail, resource type/detail, service detail/demand, solution detail)
  - `gatsby-node.js`: generates pages from Contentful products, catalogs, services, and resources
- `specs/`: business and product specifications
- `tests/`: repeatable checks (`make test` runs `tests/smoke.sh`)
- `.secrets/`: ignored local credential files (`.env.<name>`), generated by `make connector`
- `config/connectors/`: tracked env templates (`<name>.env`) for Cloudflare, Contentful, EspoCRM, GitHub and CMS
- `contentful/`: weekly Contentful backups
- `.agents/skills.json`: recommended AI skills manifest (`make skills`, `make skills-install NAME=<skill|profile|all>`)
- `.agents/skills/`: project and installed AI skills; developers install recommended skills on demand
- `scripts/skills.mjs`: skills manifest validator and on-demand installer

## Workflows

- `deploy.yml`: legacy Gatsby build and deploy to Cloudflare Pages (manual)
- `pages.yml`: legacy Gatsby build and deploy to GitHub Pages / Azure Storage (manual)
- `contentful_backup.yml`: weekly Contentful export committed to `contentful/`
- `contentful_update.yml`: Contentful bulk update (currently disabled)
- `cms_deploy.yml`: build and deploy Option B Worker (frontend + Payload CMS) to Cloudflare Workers `pro`, applying D1 migrations
- `cms_seed.yml`: manual one-time seed of production D1 from the tracked Contentful snapshot and editorial copy
- `cms_admin.yml`: manual production admin password update

## Constraints

- Follow Option B for all new frontend/backend work: keep frontend and Payload in the same Next.js/Worker codebase unless a spec change approves otherwise
- Keep UI decoupled from data sources through the DAL; pages and components must not query Payload/upstreams directly
- Business facts and editable content live in the database; page structure, presentation, and interaction logic stay in code
- Public UI follows the Deckplane design system: Inter + shared theme CSS once in the public layout, `data-w9`/`data-theme` contexts, shared tokens and controls, and local adaptations of documented marketing sections
- Keep static marketing pages static (SSG) where possible; use ISR/SSR only where data freshness or request context requires it
- Never write secrets into source code or commit history; use `.secrets/.env.<name>` files
- Declare recommended AI skills in `.agents/skills.json`; keep installation opt-in via `make skills-install`
- Keep specs, documentation, and tests in sync with changes
