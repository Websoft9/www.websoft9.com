# Websoft9 CMS

Payload 4 (Cloudflare-native) backend for the Websoft9 website:

- **Runtime**: Cloudflare Workers via `@opennextjs/cloudflare`
- **Database**: Cloudflare D1 (`@payloadcms/db-d1-sqlite`, SQLite)
- **Media**: Cloudflare R2 (`@payloadcms/storage-r2`)
- **Environments**: local dev (local D1/R2 via Wrangler) and production (`pro` on Cloudflare, deployed by CI)

## Local development

```bash
make connector NAME=cms     # Create .secrets/.env.cms and fill in values
make cms-install
make cms-dev                # Start Payload at http://localhost:3000
```

`make cms-dev` syncs `.secrets/.env.cms` to `cms/.dev.vars` and uses Wrangler's local D1/R2 bindings (`.wrangler/state`). No PostgreSQL or Docker is used.

After changing collections, create and apply local migrations:

```bash
make cms-migrate-create
make cms-migrate
make cms-types
```

Useful local commands: `make cms-build`, `make cms-preview`, `make cms-lint`.

## Production (`pro` via CI)

Production Worker: `websoft9-cms-pro`, D1 `websoft9-cms-pro`, R2 `websoft9-cms-pro-media`.
Deployment runs in GitHub Actions (`.github/workflows/cms_deploy.yml`) on `workflow_dispatch` or pushes to `main` under `cms/`.

One-time Cloudflare setup:

```bash
cd cms
npx wrangler login
npx wrangler d1 create websoft9-cms-pro
npx wrangler r2 bucket create websoft9-cms-pro-media
npx wrangler secret put PAYLOAD_SECRET --env pro
```

1. Replace `REPLACE_WITH_PRO_D1_DATABASE_ID` in `wrangler.jsonc` with the D1 id returned above.
2. Add the custom domain route (`cms.websoft9.com`) in `wrangler.jsonc` once the DNS zone is on Cloudflare.
3. Add GitHub repository/environment secrets: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID` (optional `PAYLOAD_SECRET` for build).

`npm run deploy` applies remote D1 migrations, builds the Worker with OpenNext, and deploys it.
