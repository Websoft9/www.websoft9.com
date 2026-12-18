import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { isDeepStrictEqual } from 'node:util'
import { sqliteD1Adapter } from '@payloadcms/db-d1-sqlite'
import { buildConfig, getPayload } from 'payload'
import { getPlatformProxy } from 'wrangler'
import { collections, localization } from '../src/collections/index.ts'
import { planImport, relationships } from './contentful-model.mjs'
import { editorialPlan } from './govern-content.mjs'

const [mode = '--plan', source = '../contentful/2026-12-12/export.json'] = process.argv.slice(2)
assert(['--plan', '--apply', '--verify'].includes(mode))
const { docs, report } = planImport(JSON.parse(await readFile(source, 'utf8')))
const entries = [...docs.values()]
const output = '.wrangler/contentful-review.json'
await mkdir('.wrangler', { recursive: true })
await writeFile(output, JSON.stringify({ source, ...report }, null, 2), { mode: 0o600 })
console.log(`${docs.size} documents; ${report.references} references. Review: ${output}`)
console.log(
  Object.fromEntries(
    Object.entries(report)
      .filter(([, v]) => Array.isArray(v))
      .map(([k, v]) => [k, v.length]),
  ),
)

// Read every imported identity without resolving its (possibly cyclic) relationships.
async function load(payload) {
  const existing = new Map()
  for (const collection of Object.keys(report.counts)) {
    let page = 1
    do {
      const result = await payload.find({
        collection,
        locale: 'all',
        depth: 0,
        fallbackLocale: false,
        limit: 25,
        page,
        sort: 'id',
        overrideAccess: true,
      })
      for (const row of result.docs) {
        const doc = docs.get(row.contentfulId)
        if (doc) {
          assert.equal(doc.collection, collection)
          assert.equal(doc.key, row.key ?? row.slug, `Identity changed: ${doc.id}`)
          doc.payloadId = row.id
          existing.set(doc.id, row)
        } else {
          assert(
            !entries.some((e) => e.collection === collection && e.key === (row.key ?? row.slug)),
            `Existing ${collection} key without matching source ID: ${row.key ?? row.slug}`,
          )
        }
      }
      page = result.nextPage
    } while (page)
  }
  return existing
}

async function batches(items, fn) {
  for (let i = 0; i < items.length; i += 8) {
    const results = await Promise.allSettled(items.slice(i, i + 8).map(fn))
    const error = results.find((r) => r.status === 'rejected')
    if (error) throw error.reason
  }
}

async function apply(payload, existing) {
  const fresh = entries.filter((e) => !existing.has(e.id))
  // The adapter accepts all locales at once and never copies fallback values into missing fields.
  await batches(fresh, async (doc) => {
    const row = await payload.db.create({
      collection: doc.collection,
      data: structuredClone(doc.data),
    })
    doc.payloadId = row.id
  })
  console.log(`Created ${fresh.length} identities with localized content`)
  let linked = 0
  await batches(entries, async (doc) => {
    const row = existing.get(doc.id)
    const refs = relationships(doc, docs)
    if (!Object.values(refs).some((v) => !Array.isArray(v) || v.length)) return
    if (row) {
      // Resume an interrupted first pass only. Never overwrite a subsequently edited record.
      if (
        row.updatedAt !== doc.data.updatedAt ||
        Object.keys(refs).some((k) => (Array.isArray(row[k]) ? row[k].length : row[k] != null))
      )
        return
    }
    const identity = doc.collection === 'resources' ? { slug: doc.key } : { key: doc.key }
    await payload.db.updateOne({
      collection: doc.collection,
      id: doc.payloadId,
      data: { ...identity, ...refs, updatedAt: doc.data.updatedAt },
      returning: false,
    })
    linked++
  })
  console.log(`Linked ${linked} documents`)
}

function matches(expected, actual) {
  if (Array.isArray(expected))
    return (
      (actual?.length ?? 0) === expected.length &&
      expected.every((item, i) => matches(item, actual[i]))
    )
  if (expected && typeof expected === 'object')
    return Object.entries(expected).every(([k, v]) => k === 'id' || matches(v, actual?.[k]))
  return expected === actual || (expected === '' && actual == null)
}

async function verify(payload, rows) {
  assert.equal(rows.size, docs.size, 'Missing documents')
  const errors = []
  const edits =
    source === '../contentful/2026-12-12/export.json'
      ? editorialPlan(docs, report).changes
      : new Map()
  // Accept only an exact match with either the snapshot or its known local editorial patch.
  for (const { doc, field, locale, value } of edits.values()) {
    if (rows.get(doc.id)?.[field]?.[locale] === value)
      doc.data[field] = { ...doc.data[field], [locale]: value }
  }
  for (const doc of entries) {
    const row = rows.get(doc.id)
    for (const [key, value] of Object.entries(doc.data)) {
      if (['updatedAt', 'createdAt'].includes(key)) continue
      if (!matches(value, row[key])) errors.push(`${doc.collection}/${doc.key}.${key}`)
    }
    for (const [name, value] of Object.entries(relationships(doc, docs))) {
      const stored = Array.isArray(value) ? (row[name] ?? []) : row[name]
      if (!isDeepStrictEqual(value, stored)) errors.push(`${doc.collection}/${doc.key}.${name}`)
    }
  }
  if (errors.length) {
    await writeFile(output, JSON.stringify({ source, ...report, errors }, null, 2), { mode: 0o600 })
    throw new Error(`${errors.length} mismatches: ${errors.slice(0, 15).join(', ')}`)
  }
  for (const locale of ['en-US', 'zh-CN']) {
    const home = entries.find((d) => d.collection === 'pages' && d.key === 'Index')
    if (!home) continue
    const page = await payload.findByID({
      collection: 'pages',
      id: home.payloadId,
      locale,
      depth: 2,
      overrideAccess: false,
    })
    assert.equal(page.title, home.data.title[locale])
    assert(page.sections.length && page.sections.every((s) => s.title))
    console.log(`${locale}: ${page.title} (${page.sections.length} sections)`)
  }
  console.log(`Verified ${rows.size} documents and ${report.references} references`)
}

if (mode !== '--plan') {
  assert(!process.env.CLOUDFLARE_ENV && process.env.PAYLOAD_DROP_DATABASE !== 'true')
  const proxy = await getPlatformProxy({ configPath: 'wrangler.jsonc', remoteBindings: false })
  try {
    assert.equal(proxy.env.CMS_ENV, 'dev')
    const config = buildConfig({
      collections,
      localization,
      secret: randomUUID(),
      db: sqliteD1Adapter({ binding: proxy.env.D1, push: false }),
      typescript: { autoGenerate: false },
    })
    const payload = await getPayload({ config })
    if (mode === '--apply') await apply(payload, await load(payload))
    await verify(payload, await load(payload))
    assert.deepEqual((await proxy.env.D1.prepare('PRAGMA foreign_key_check').all()).results, [])
  } finally {
    await proxy.dispose()
  }
}
