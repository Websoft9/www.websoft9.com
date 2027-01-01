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
check specs/content-model.md
check tests/cms-locales.mjs
check specs/prd.md
check tests/README.md
check config/connectors/contentful.env
check config/connectors/espocrm.env
check config/connectors/github.env
check config/connectors/cms.env
check config/connectors/cloudflare.env
check scripts/export-contentful.mjs
check scripts/skills.mjs
check scripts/clear-opencode.mjs
check scripts/component-usage.mjs
check docs/component-usage.md
check tests/skills.mjs
check .agents/README.md
check .agents/skills.json
if node tests/skills.mjs >/dev/null; then
  echo "ok   tests/skills.mjs"
else
  echo "FAIL tests/skills.mjs"
  fail=1
fi
check config/contentful/index.json
check config/contentful/content-types/product.json
check cms/package.json
check cms/scripts/contentful-model.mjs
check cms/scripts/import-contentful.mjs
check cms/scripts/govern-content.mjs
check cms/scripts/store-media.mjs
check cms/src/collections/Reviews.ts
check cms/src/collections/Globals.ts
check cms/src/data/site.ts
check cms/src/data/site-copy.ts
check cms/src/components/site/SiteShell.tsx
check cms/src/components/site/SiteNav.tsx
check 'cms/src/app/(site)/[lang]/page.tsx'
check 'cms/src/app/(site)/[lang]/[...path]/page.tsx'
check 'cms/src/app/(site)/[lang]/design.css'
check tests/site-routes.mjs
if [ -d cms/node_modules/tsx ]; then
  (cd cms && node --import tsx ../tests/contentful-import.mjs)
  (cd cms && node --import tsx ../tests/public-html-cache.mjs)
fi
check cms/wrangler.jsonc
check cms/next.config.ts
check cms/open-next.config.ts
check cms/src/payload.config.ts
check cms/src/collections/Products.ts
check cms/src/collections/Resources.ts
check cms/src/collections/Directory.ts
check cms/src/collections/Publishing.ts
check cms/src/data/catalog.ts
check cms/src/components/site/AppsListing.tsx
check cms/src/components/site/ResourcesListing.tsx
check cms/src/components/site/ProductDetail.tsx
check cms/src/components/site/ResourceDetail.tsx
check cms/src/components/site/ServiceDetail.tsx
check 'cms/src/app/(site)/[lang]/apps/page.tsx'
check 'cms/src/app/(site)/[lang]/apps/[slug]/page.tsx'
check 'cms/src/app/(site)/[lang]/resources/page.tsx'
check 'cms/src/app/(site)/[lang]/[type]/[slug]/page.tsx'
check 'cms/src/app/(site)/[lang]/pricing/page.tsx'
check 'cms/src/app/(site)/[lang]/about-us/page.tsx'
check 'cms/src/app/(site)/[lang]/about-us/_components/AboutView.tsx'
check 'cms/src/app/(site)/[lang]/about-us/_components/about.module.css'
check 'cms/src/app/(site)/[lang]/events/page.tsx'
check 'cms/src/app/(site)/[lang]/events/_components/EventsView.tsx'
check cms/src/proxy.ts
check 'cms/src/app/(site)/[lang]/customers/page.tsx'
check 'cms/src/app/(site)/[lang]/customers/_components/CustomersView.tsx'
check 'cms/src/app/(site)/[lang]/awards/page.tsx'
check 'cms/src/app/(site)/[lang]/awards/_components/AwardsView.tsx'
check 'cms/src/app/(site)/[lang]/certificates/page.tsx'
check 'cms/src/app/(site)/[lang]/certificates/_components/CertificatesView.tsx'
check 'cms/src/app/(site)/[lang]/case/page.tsx'
check 'cms/src/app/(site)/[lang]/case/_components/CaseView.tsx'
check 'cms/src/app/(site)/[lang]/shop/page.draft.tsx'
check 'cms/src/app/(site)/[lang]/shop/_components/ShopView.tsx'
check 'cms/src/app/(site)/[lang]/shop/_components/ShopView.module.css'
check 'cms/src/app/(site)/[lang]/shop/_fixtures/copy.ts'
check 'cms/src/app/(site)/[lang]/customer-success/page.draft.tsx'
check 'cms/src/app/(site)/[lang]/customer-success/_components/SuccessView.tsx'
check 'cms/src/app/(site)/[lang]/customer-success/_components/SuccessView.module.css'
check 'cms/src/app/(site)/[lang]/customer-success/_fixtures/copy.ts'
check "cms/src/app/(frontend)/demo-a/page.tsx"
check "cms/src/app/(frontend)/demo-b/page.tsx"
check .github/workflows/cms_deploy.yml
check .github/workflows/cms_seed.yml
check .github/workflows/cms_admin.yml
check cms/scripts/create-admin.mjs
check cms/scripts/set-admin-password.mjs
check cms/scripts/export-seed.mjs

# Verify `make connector NAME=all` creates env files from all templates in isolation
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
cp Makefile "$tmp/Makefile"
mkdir -p "$tmp/config/connectors"
cp config/connectors/*.env "$tmp/config/connectors/"
if make -C "$tmp" connector NAME=all >/dev/null; then
  echo "ok   make connector NAME=all"
else
  echo "FAIL make connector NAME=all"
  fail=1
fi
for template in "$tmp"/config/connectors/*.env; do
  name="$(basename "$template" .env)"
  check "$tmp/.secrets/.env.$name"
done

if [ "$fail" -ne 0 ]; then
  exit 1
fi

echo "smoke checks passed"
