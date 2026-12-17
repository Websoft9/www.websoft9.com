# Tests

This directory contains repeatable automated checks, run via `make test`.

## Conventions

- Write lightweight checks as `*.sh` scripts without extra runtime dependencies
- Checks must run offline, be idempotent, and not modify tracked files
- Tests that need external services read credentials from `.secrets/.env.<name>` and skip when absent
- Add corresponding checks when implementing new features
