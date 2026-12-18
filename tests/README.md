# Tests

This directory contains repeatable automated checks, run via `make test`.

## Conventions

- Write lightweight checks as `*.sh` scripts without extra runtime dependencies
- Checks must run offline, be idempotent, and not modify tracked files
- Tests that need external services read credentials from `.secrets/.env.<name>` and skip when absent
- Add corresponding checks when implementing new features

The Payload checks use the `cms/` dependency tree. `make test` includes the offline snapshot mapping suite when tsx is installed. From `cms/`, run `node --import tsx ../tests/cms-locales.mjs` for isolated D1 migrations and editorial approvals, and `node --import tsx ../tests/site-routes.mjs` against the seeded local Next.js site (`SITE_PORT=9124` by default).
