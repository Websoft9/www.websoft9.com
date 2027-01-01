# Multilingual website content model

The Payload collections in `cms/src/collections/` define the schema. The migration baseline is `config/contentful/content-types/`, checked against the 2026-12-12 export, Gatsby page queries, templates and `source/gatsby-node.js`.

## Core principles

- One business entity, one source of truth
- Stable `key` or `slug` for business identity
- Relationships expressed with Relationship fields
- Content separated from presentation
- Never store query-derived results
- Localize only translatable fields
- External systems accessed through the DAL
- CMS fields named by business semantics

## Page composition and editable globals

- Pages are code-owned route components under `cms/src/app/(site)/[lang]/`. Page structure, section order, component relationships, layout and interaction stay in JSX; do not build new pages on CMS block composition.
- Payload owns business facts, content assets, taxonomy, navigation and editable content. Editable site-wide and homepage copy lives in typed globals (`site-settings`, `homepage`); navigation is editable through the `menus` collection. Detailed copy for pages comes from `features`, `products`, `services`, `resources` and other domain collections; UI labels, validation and formatting stay in application dictionaries.
- Code-owned static page intros and headings live in `cms/src/data/site-copy.ts` as bilingual fallback copy. Do not move page structure or section ordering into new CMS fields.
- Historical `pages` and `sections` collections remain read-only import compatibility until cutover. The Contentful `page`/`blockHero` mapping stays for import audit, but new frontend code must not depend on generic page/section rendering. `features`, `assets` and `menus` remain content or navigation sources where they carry reusable meaning.

## Identity and languages

- Use one document per entity. `contentfulId` holds the optional unique source `sys.id` for matching imports. Use `key` (`slug` on resources) for stable public identity. Never join by a translated label.
- Contentful and Payload default to `en-US`. Chinese (`zh-CN`) falls back to English. Gatsby defaults to Chinese for routing; the catalog DAL keeps that default and accepts an explicit locale. Pass the route locale to every source and include it in cache keys.
- Localize titles, prose, SEO, actions, links with language-specific destinations, screenshots, and other editorial arrays. Keep references, page structure, classification, technical specifications and identifiers shared. Catalog recommendations can vary by locale.
- UI labels, validation and pagination belong to application dictionaries (`source/locales` in Gatsby). Keep menu labels, campaign buttons and marketing copy in Payload. Do not persist component styles, counts, filtered lists or rendered HTML.
- Use `fallbackLocale: false` when auditing translations. Keep missing copy, duplicate text, shared-field conflicts, prices and proposed translations in the authenticated `content-reviews` collection. A decision requires a signed-in reviewer and a note. Applying an approved article translation is explicit. Other reviews track edits made on the linked entity. Review status does not automatically unpublish existing records.

## Source mapping

| Contentful ID | Payload collection | Mapping and ownership |
| --- | --- | --- |
| `catalog` | `catalogs` | `catalog[]` → `parents[]`; preserve multiple parents, order and position. Query products by `products.catalogs`. |
| `product` | `products` | Catalogs, components, related apps, solutions, plans, specifications, license, audiences, industries and languages. `distribution` stores edition and versions. `screenshots[].key/value` → `alt/url`; `faq` → question/answer. |
| `service` | `services` | Ordered catalogs, related services, products, cases, selected resources, customer types, tasks, values and purchase copy. `offers` stores display amounts by explicit market and currency. Billing belongs to the commerce system. |
| `blog` / `aboutContent` | `resources` / `resource-types` | `type` → `resourceType`; keep `solution` as a type. Preserve Markdown, authors, people, customers, features, downloads, related resources and `time` → `publishedAt`. Product learning resources come from `resources.products`. |
| `seo` / `price` | `tags` / `price-models` | `keyword` → tag key; `name` → localized title. Use shared `topics` and `pricingModels` references. Keep legacy inline arrays read-only until matched. |
| `language` / `license` | `programming-languages` / `licenses` | Programming languages are distinct from `products.supportedLanguages` and CMS locales. |
| `aboutAppPersonnel` / `delivery` | `audiences` / `industries` | Shared product and service classification by key. |
| `aboutPartnerType` / `marketplace` / `basePerson` | `organization-types` / `organizations` / `people` | Customers, partners, authors and testimonials. `name` or `fullName` → title; job title → role. Email requires authenticated read access. |
| `aboutMedia` / `support` | `media-types` / `support-options` | Reference vocabularies; use the source ID if no key exists. |
| `media` | `assets` | Preserve localized external URLs and alt text; optionally select a localized `media` upload from R2. Use source IDs for missing or duplicate slugs. Product `logoAsset` takes precedence over legacy `logo`. |
| `page` / `blockHero` / `baseFeature` | `pages` / `sections` / `features` | `page.content` → ordered sections. `blockHero.features` → ordered polymorphic items, including nested sections. Keep `Index` and other page keys case-sensitive. Map button/link key/value pairs to label/url. |
| `menu` | `menus` | Use source ID for key, `type` → placement, `sort` → position. Ordered items include nested menus and entity references. Bound traversal depth and check cycles before publishing. |

## Cutover rules

1. Import by source ID in two passes: identities and translations, then references. Never materialize fallback as a translation. Keep original Contentful rich text JSON in `marketplaceContent` until its links are resolved. Review conflicts when old localized fields now share a value, including catalog parents, product categories, resource types and hardware requirements.
2. Use unprefixed public URLs for the default English locale and `/<language>` for other languages (currently `/zh`; future languages use `/fr`, etc.). Products use `/apps/{routeSlug || key}`, categories `/apps/category/{key}`, tags `/apps/tag/{key}`, resources `/{resourceType.key}/{routeSlug || slug}` (use `solutions` for `solution`), services `/services/{key}` and inquiries `/demand/{key}`. Legacy `/en-US` and `/zh-CN` prefixes redirect to the current URLs. Resolve old paths inside the new site only. Product paths take precedence over six ambiguous legacy category paths. Filter and paginate with query parameters, counting each document once. The migration report audits the original paths, including their collisions.
3. The export has four translated resource slugs and one translated product key. Store these as `routeSlug` overrides. All 13 services have different amounts between locales. Confirm market and currency independently before converting `pricing` to offers. Never infer currency from language.
4. D1 migration upgrades the initial Payload schema only. It preserves legacy columns, seeds parents and uses reverse membership where product catalogs are absent. Rolling back discards new fields and collections. Back up before deploying. Contentful import, route changes and production deployment are separate operations.

## Local seed policy

`cms/scripts/contentful-model.mjs` maps the export offline. The importer treats published entries and file metadata as separate source identities. Media URLs stay external. Accept both plain screenshot URLs and key/value pairs, omit blank URLs and normalize single distribution versions to lists. Trim accidental key whitespace and record the original keys. Use the license name for a missing primary title, “Bottom Menu” for the unnamed English footer root, and the original first publication date when a resource lacks `time`.

Shared fields prefer the primary locale; report differing alternatives, untranslated titles, prose gaps, identical prose, post-publication changes, unresolved prices and legacy path conflicts in `cms/.wrangler/contentful-review.json`. Review these before releasing content. The seed runs independently of Gatsby. See [local import commands](../cms/README.md#import-the-historical-contentful-snapshot-local-d1-only).

Run `node --import tsx ../tests/cms-locales.mjs` from `cms/` after installing CMS dependencies to exercise migrations and bilingual Payload reads on ephemeral local D1.
