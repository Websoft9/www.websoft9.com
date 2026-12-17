# Architecture

## Tech Stack

- Frontend: Gatsby 4 (React 17), Material UI, styled-components
- Content: migrating from Contentful to Payload 4 on Cloudflare Workers (`cms/`) with D1 (SQLite) and R2; Gatsby still uses `gatsby-source-contentful` until cutover
- i18n: `gatsby-plugin-react-i18next`; UI text in `source/locales/{en-US,zh-CN}`, content in CMS (`en-US` default, `zh-CN`)
- Deployment: website static build via GitHub Actions; CMS has local `dev` (Wrangler local D1/R2, Make targets) and production `pro` (Cloudflare Workers, deployed by GitHub Actions `cms_deploy.yml`)

## Layout

- `source/`: site code and static assets
  - `src/pages/`: static pages (home, about, contact, pricing, resources, services, solutions, partners, download, demo, ticket, etc.)
  - `src/templates/`: Contentful-driven templates (app catalog/center/detail, resource type/detail, service detail/demand, solution detail)
  - `gatsby-node.js`: generates pages from Contentful products, catalogs, services, and resources
- `cms/`: Payload 4 + Next.js CMS on Cloudflare Workers (OpenNext), D1 database, R2 media; initial collections: products, catalogs, services, resources, media, users
- `specs/`: business and product specifications
- `tests/`: repeatable checks (`make test` runs `tests/smoke.sh`)
- `.secrets/`: env templates for Contentful, EspoCRM, GitHub, CMS and generated ignored `.env.<name>` files
- `contentful/`: weekly Contentful backups

## Workflows

- `deploy.yml`: build and deploy to Cloudflare Pages (manual)
- `pages.yml`: build and deploy to GitHub Pages / Azure Storage (manual)
- `contentful_backup.yml`: weekly Contentful export committed to `contentful/`
- `contentful_update.yml`: Contentful bulk update (currently disabled)
- `cms_deploy.yml`: apply D1 migrations and deploy CMS to Cloudflare Workers `pro`

## Constraints

- Keep the site static and builds reproducible
- Never write secrets into source code or commit history; use `.secrets/.env.<name>` files
- Keep specs, documentation, and tests in sync with changes
