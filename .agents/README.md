# AI Skills

`.agents/skills.json` is the repository's **skills manifest** (recommendations manifest). It declares the AI skills recommended for this repository; nothing is installed automatically.

## Commands

```bash
make skills                                # List recommended skills, profiles and status
make skills-install NAME=cms               # Install every skill in a profile
make skills-install NAME=content-modeling  # Install one skill
make skills-install NAME=all               # Install all recommended skills
make skills-install NAME=cms FORCE=1       # Replace installed copies
```

You can also run `node scripts/skills.mjs list` and `node scripts/skills.mjs install <skill|profile|all> [--force]`.

## Manifest format

- `schemaVersion`: currently `1`.
- `recommended`: list of skills with a unique `id`, `description`, and `source`.
  - Local source: `{ "type": "local", "path": ".agents/skills/<id>" }` for bundled skills, or another path inside the repository.
  - Git source: `{ "type": "git", "url": "https://github.com/org/repo.git", "ref": "main", "path": "skills/<id>" }` (`ref` and `path` are optional).
- `profiles`: optional named groups for installing a set of skills on demand.

Every skill directory must contain `SKILL.md` whose frontmatter `name` matches the manifest `id`. Bundled skills live in `.agents/skills/<id>/`; installed copies also go to `.agents/skills/<id>/`.

To recommend another skill, add an entry to `.agents/skills.json` (and optionally a profile), then run `make skills` and `make test`.
