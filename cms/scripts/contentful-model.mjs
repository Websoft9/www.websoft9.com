import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { isDeepStrictEqual } from 'node:util'
import { collections } from '../src/collections/index.ts'

const en = 'en-US'
const zh = 'zh-CN'
const models = {
  aboutAppPersonnel: 'audiences',
  aboutContent: 'resource-types',
  aboutMedia: 'media-types',
  aboutPartnerType: 'organization-types',
  baseFeature: 'features',
  basePerson: 'people',
  blockHero: 'sections',
  blog: 'resources',
  catalog: 'catalogs',
  delivery: 'industries',
  language: 'programming-languages',
  license: 'licenses',
  marketplace: 'organizations',
  media: 'assets',
  menu: 'menus',
  page: 'pages',
  price: 'price-models',
  product: 'products',
  seo: 'tags',
  service: 'services',
  support: 'support-options',
}

// Only exceptions to same-name field copying. Relationship cardinality and localization
// come from the actual Payload schema, including polymorphic page and menu items.
const aliases = {
  aboutMedia: { name: 'title' },
  baseFeature: { type: 'kinds', image: 'imageUrl', link: 'links' },
  basePerson: {
    fullName: 'title',
    title: 'role',
    type: 'kind',
    blog: 'blogUrl',
    customer: 'organization',
  },
  blockHero: {
    type: 'kinds',
    subTitle: 'subtitle',
    backgourdImage: 'backgroundImage',
    media: 'mediaUrl',
    features: 'items',
    inputBox: 'inputs',
    link: 'links',
  },
  blog: {
    type: 'resourceType',
    time: 'publishedAt',
    features_List: 'featureList',
    featureImage: 'imageUrl',
    author: 'authors',
    persons: 'people',
    resources: 'relatedResources',
    marketplace: 'marketplaceContent',
    action: 'actions',
  },
  catalog: { catalog: 'parents', recommend: 'recommendations' },
  language: { name: 'title' },
  marketplace: { name: 'title', type: 'kind', siteurl: 'websiteUrl', storeurl: 'storeUrl' },
  media: { imageurl: 'url', type: 'kinds' },
  menu: { submenu: 'items', sort: 'position', type: 'placement', link: 'url' },
  page: { content: 'sections' },
  price: { name: 'title' },
  product: {
    logo: 'logoAsset',
    component: 'components',
    solution: 'solutions',
    industry: 'industries',
    licenseadditional: 'licenseAdditional',
    program: 'programmingLanguages',
    websiteurl: 'websiteUrl',
    os: 'operatingSystems',
    supportLanguage: 'supportedLanguages',
    saleOnMarketPlace: 'marketplaceContent',
  },
  seo: { name: 'title', type: 'kinds' },
  support: { name: 'title' },
  service: {
    featureImage: 'imageUrl',
    BuyRemark: 'buyRemark',
    services: 'relatedServices',
    customerType: 'customerTypes',
    task: 'tasks',
  },
}
const common = {
  tags: 'topics',
  catalog: 'catalogs',
  userType: 'audiences',
  priceModel: 'pricingModels',
}

function valueFor(field, value, report, id) {
  if (field.type === 'date') return new Date(value).toISOString()
  if (field.type !== 'array') return value
  return value.flatMap((item) => {
    if (field.name === 'screenshots') {
      const url = typeof item === 'string' ? item : item.value
      if (!url?.trim()) {
        report.emptyScreenshots.push(id)
        return []
      }
      return [{ id: randomUUID(), url, ...(item.key ? { alt: item.key } : {}) }]
    }
    const [left, right] = field.fields
    const body = right.hasMany && !Array.isArray(item.value) ? [item.value] : item.value
    return [{ id: randomUUID(), [left.name]: item.key, [right.name]: body }]
  })
}

function fileEntry({ sys, fields }) {
  const imageurl = Object.fromEntries(
    Object.entries(fields.file).map(([locale, file]) => [
      locale,
      file.url.startsWith('//') ? `https:${file.url}` : file.url,
    ]),
  )
  return {
    sys: { ...sys, contentType: { sys: { id: 'media' } } },
    fields: { title: fields.title, description: fields.description, imageurl },
  }
}

export function planImport(snapshot) {
  const report = {
    counts: {},
    conflicts: [],
    prices: [],
    missingTitles: [],
    repeatedCopy: [],
    missingCopy: [],
    emptyScreenshots: [],
    changedSincePublication: [],
    normalizedKeys: [],
    uncategorized: [],
    skipped: [],
    aliases: [],
    collisions: [],
    cycles: [],
    references: 0,
  }
  const docs = new Map()
  const keys = new Set()
  for (const { sys, fields } of [...snapshot.entries, ...snapshot.assets.map(fileEntry)]) {
    const id = sys.id
    if (!sys.publishedVersion || sys.archivedVersion) {
      report.skipped.push(id)
      continue
    }
    if (sys.version > sys.publishedVersion + 1) report.changedSincePublication.push(id)
    const type = sys.contentType.sys.id
    const collection = models[type]
    const config = collections.find((c) => c.slug === collection)
    assert(config && !docs.has(id), `Unknown type or duplicate: ${type}/${id}`)
    const raw = fields.key?.[en] ?? fields.slug?.[en] ?? fields.keyword?.[en] ?? id
    let key = raw.trim()
    if (type === 'media' && keys.has(`${collection}:${key}`)) key = id
    assert(key && !keys.has(`${collection}:${key}`), `Duplicate ${collection}/${key}`)
    keys.add(`${collection}:${key}`)
    if (key !== raw) report.normalizedKeys.push({ id, raw, key })
    const data = {
      contentfulId: id,
      [type === 'blog' ? 'slug' : 'key']: key,
      createdAt: sys.createdAt,
      updatedAt: sys.updatedAt,
    }
    const refs = {}
    for (const [name, local] of Object.entries(fields)) {
      if (!local) continue
      if (['key', 'slug', 'keyword'].includes(name)) {
        if (local[zh] && local[zh] !== raw) data.routeSlug = { [zh]: local[zh] }
        continue
      }
      if (name === 'pricing') {
        report.prices.push({ key, amounts: local })
        continue
      }
      const target = aliases[type]?.[name] ?? common[name] ?? name
      const field = config.fields.find((f) => f.name === target)
      assert(field, `Unmapped field: ${type}.${name}`)
      if (!field.localized && local[zh] != null && !isDeepStrictEqual(local[en], local[zh])) {
        report.conflicts.push({ id, key, collection, field: target, values: local })
      }
      const source = local[en] ?? local[zh]
      if (source == null) continue
      if (field.type === 'relationship') {
        assert(!field.localized, `Localized relationship needs explicit handling: ${target}`)
        refs[target] = { field, ids: [source].flat().map((link) => link.sys.id) }
      } else if (field.localized) {
        data[target] = Object.fromEntries(
          Object.entries(local).map(([lang, value]) => {
            assert([en, zh].includes(lang), `Unsupported locale: ${lang}`)
            return [lang, valueFor(field, value, report, id)]
          }),
        )
        if (field.type === 'textarea' && (local[en] || local[zh])) {
          if (!local[en] || !local[zh])
            report.missingCopy.push({ id, target, locale: local[en] ? zh : en })
          else if (local[en] === local[zh]) report.repeatedCopy.push({ id, target })
        }
      } else data[target] = valueFor(field, source, report, id)
    }
    if (type === 'license' && !data.title?.[en]) data.title = { [en]: data.name }
    if (type === 'blog' && !data.publishedAt) data.publishedAt = sys.firstPublishedAt
    if (type === 'product' && !refs.catalogs?.ids.length) report.uncategorized.push(key)
    for (const lang of [en, zh]) {
      if (data.title?.[lang]) continue
      report.missingTitles.push({ id, collection, key, locale: lang })
      // D1 requires a title on each locale row. Empty text preserves Payload's fallback.
      if (Object.values(data).some((v) => v?.[lang] != null)) data.title[lang] = ''
    }
    if (type === 'menu' && data.placement === 'BottomMenu' && !data.title[en])
      data.title[en] = 'Bottom Menu'
    assert(data.title?.[en], `Missing primary title: ${id}`)
    docs.set(id, { id, key, collection, data, refs, fields })
    report.counts[collection] = (report.counts[collection] ?? 0) + 1
  }
  for (const doc of docs.values()) {
    for (const { field, ids } of Object.values(doc.refs)) {
      for (const id of ids) {
        assert(
          [field.relationTo].flat().includes(docs.get(id)?.collection),
          `Invalid ${doc.id}.${field.name} → ${id}`,
        )
        report.references++
      }
    }
  }
  auditRoutes(docs, report)
  return { docs, report }
}

export function relationships(doc, docs) {
  return Object.fromEntries(
    Object.entries(doc.refs).map(([name, { field, ids }]) => {
      const values = ids.map((id) => {
        const { payloadId, collection } = docs.get(id)
        assert(payloadId, `Missing target ${id}`)
        return Array.isArray(field.relationTo)
          ? { relationTo: collection, value: payloadId }
          : payloadId
      })
      return [name, field.hasMany ? values : values[0]]
    }),
  )
}

function auditRoutes(docs, report) {
  const visited = new Set()
  function visit(doc, path) {
    if (path.includes(doc.id)) {
      report.cycles.push([...path, doc.id])
      return
    }
    if (visited.has(doc.id)) return
    visited.add(doc.id)
    for (const id of (doc.refs.parents ?? doc.refs.items)?.ids ?? []) {
      if (docs.get(id).collection === doc.collection) visit(docs.get(id), [...path, doc.id])
    }
  }
  for (const doc of docs.values()) visit(doc, [])
  for (const locale of [en, zh]) {
    const routes = new Map()
    const add = (path, id) => {
      if (routes.has(path) && routes.get(path) !== id)
        report.collisions.push({ locale, path, ids: [routes.get(path), id] })
      routes.set(path, id)
    }
    const counts = new Map()
    for (const { collection, key, id, data, fields, refs } of docs.values()) {
      const slug = data.routeSlug?.[locale] || key
      if (collection === 'products') {
        add(`/apps/${slug}`, id)
        for (const cat of refs.catalogs?.ids ?? []) counts.set(cat, (counts.get(cat) ?? 0) + 1)
      }
      if (collection === 'resources') {
        const type = docs.get(refs.resourceType.ids[0])
        const oldType = docs.get((fields.type[locale] ?? fields.type[en]).sys.id)
        const path = `/${type.key}/${slug}`
        add(path, id)
        counts.set(type.id, (counts.get(type.id) ?? 0) + 1)
        if (type !== oldType)
          report.aliases.push({ locale, from: `/${oldType.key}/${slug}`, to: path, id })
      }
      if (collection === 'services') {
        add(`/services/${docs.get(refs.catalogs.ids[0]).key}/${key}`, id)
        add(`/demand/${key}`, id)
        report.aliases.push({
          locale,
          from: `/demand/${data.title[locale] || data.title[en]}`,
          to: `/demand/${key}`,
          id,
        })
      }
    }
    const pages = (path, id, total, size) => {
      for (let i = 2; i <= Math.ceil(total / size); i++) add(`${path}/${i}`, id)
    }
    pages('/apps/page', 'apps', report.counts.products, 99)
    for (const { collection, key, id, refs, fields } of docs.values()) {
      if (
        collection === 'catalogs' &&
        refs.parents?.ids.some((parent) =>
          docs.get(parent).refs.parents?.ids.some((root) => docs.get(root).key === 'product'),
        )
      ) {
        add(`/apps/${key}`, id)
        pages(`/apps/${key}`, id, counts.get(id), 99)
        if (key !== fields.key[en])
          report.aliases.push({ locale, from: `/apps/${fields.key[en]}`, to: `/apps/${key}`, id })
      }
      if (collection === 'resource-types') {
        add(`/${key}`, id)
        pages(`/${key}`, id, counts.get(id), 9)
      }
    }
    for (const alias of report.aliases.filter((a) => a.locale === locale)) add(alias.from, alias.id)
  }
}
