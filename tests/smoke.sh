#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")/.."

fail=0
check() {
  local path="$1"
  if [ -e "$path" ]; then
    echo "ok   $path"
  else
    echo "FAIL $path"
    fail=1
  fi
}

check AGENTS.md
check Makefile
check specs/README.md
check specs/business-brief.md
check specs/architecture.md
check specs/prd.md
check tests/README.md
check .secrets/contentful.env.example
check .secrets/espocrm.env.example
check .secrets/github.env.example
check .secrets/cms.env.example
check scripts/cms-start.sh
check scripts/cms-stop.sh
check cms/package.json
check cms/wrangler.jsonc
check cms/next.config.ts
check cms/open-next.config.ts
check cms/src/payload.config.ts
check cms/src/collections/Products.ts
check cms/src/collections/Resources.ts
check .github/workflows/cms_deploy.yml

if [ "$fail" -ne 0 ]; then
  exit 1
fi

echo "smoke checks passed"
