# AGENTS.md

Shared conventions for AI developers working in this repository.

## Project Overview

Websoft9 official website: Gatsby frontend + Contentful Headless CMS, with multilingual support (`source/locales`).
See `specs/` for business context and requirements, and `docs/` for detailed documentation.

## Directory Layout

- `source/`: Gatsby site source
- `specs/`: concise specifications (business, architecture, PRD)
- `tests/`: automated checks (run by `make test`)
- `.secrets/`: external app env var templates (`*.env`) and generated ignored `.env.<name>` files
- `docs/`: existing detailed documentation
- `contentful/`: periodic Contentful backups
- `.agents/skills/`: project-specific AI skills; load the matching `SKILL.md` before the task

## Common Commands

```bash
make help                       # Show grouped commands
make install                    # Install dependencies
make develop                    # Start local development server
make build                      # Build production site
make test                       # Run tests/
make connector NAME=contentful  # Create .secrets/.env.contentful
make connector NAME=all         # Create env files for all connectors
make connectors                 # Show connector status
```

## Workflow

1. Read the relevant documents in `specs/` before making changes.
2. Confirm scope before editing; update `specs/` when business or architecture changes.
3. Add repeatable checks in `tests/` for new features when practical, and keep `make test` passing.
4. Run `make test` before committing; run `make build` when frontend build behavior is affected.

## Environment Variables and External Apps

- Store external app credentials in `.secrets/.env.<name>` files (e.g. `.secrets/.env.contentful`, `.secrets/.env.espocrm`, `.secrets/.env.github`).
- Generate them with `make connector NAME=<name|all>` from `.secrets/<name>.env`; never commit `.env.*` files.
- To add a connector, add a matching `<name>.env` template in `.secrets/`.

## Conventions

- Keep specification documents concise and limited to stable business and technical decisions.
- Never commit real secrets, tokens, or personal credentials.
- Check `.github/workflows/` before changing dependencies or build behavior.
- Use English for code, commands, and documentation.
