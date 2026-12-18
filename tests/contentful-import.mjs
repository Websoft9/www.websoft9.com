// Run from cms/: node --import tsx ../tests/contentful-import.mjs
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import { planImport, relationships } from '../cms/scripts/contentful-model.mjs'

const snapshot = JSON.parse(
  await readFile(new URL('../contentful/2026-12-12/export.json', import.meta.url)),
)
const { docs, report } = planImport(snapshot)
const list = [...docs.values()]
const get = (collection, key) => list.find((d) => d.collection === collection && d.key === key)

test('all published entries and files have unique destinations', () => {
  assert.equal(docs.size, snapshot.entries.length + snapshot.assets.length)
  assert.equal(report.counts.products, 384)
  assert.equal(report.counts.pages, 19)
  assert.equal(report.counts.resources, 123)
  assert.equal(report.counts.assets, 448)
  assert.equal(report.cycles.length, 0)
  assert.equal(report.prices.length, 13)
  assert(list.filter((d) => d.collection === 'services').every((d) => !d.data.offers))
})

test('preserve both screenshot formats and version lists', () => {
  let count = 0
  for (const { fields, data } of list.filter((d) => d.collection === 'products')) {
    for (const [lang, raw] of Object.entries(fields.screenshots ?? {})) {
      const urls = raw.map((item) => (typeof item === 'string' ? item : item.value)).filter(Boolean)
      assert.deepEqual(
        data.screenshots[lang].map((item) => item.url),
        urls,
      )
      count += urls.length
    }
    for (const edition of data.distribution ?? []) assert(Array.isArray(edition.versions))
  }
  assert.equal(count, 868)
  assert.equal(get('products', 'ansible').data.screenshots['en-US'][0].alt, 'architecture')
})

test('preserve order and type across polymorphic references', () => {
  list.forEach((doc, i) => {
    doc.payloadId = i + 1
  })
  const index = get('pages', 'Index')
  assert.deepEqual(
    relationships(index, docs).sections,
    index.fields.content['en-US'].map((link) => docs.get(link.sys.id).payloadId),
  )
  for (const doc of list.filter((d) => d.refs.items)) {
    const links = relationships(doc, docs).items
    for (const [i, id] of doc.refs.items.ids.entries()) {
      assert.deepEqual(links[i], {
        relationTo: docs.get(id).collection,
        value: docs.get(id).payloadId,
      })
    }
  }
  assert.equal(report.references, 7664)
})

test('audit language-specific paths, shared categories and fallback gaps', () => {
  assert.equal(get('products', 'dsh').data.routeSlug['zh-CN'], 'deepseek-harness')
  assert.equal(report.conflicts.filter((c) => c.field === 'resourceType').length, 22)
  assert.equal(report.aliases.filter((a) => a.from.startsWith('/blog/')).length, 22)
  assert.equal(new Set(report.collisions.map((c) => c.path)).size, 6)
  assert(!get('products', 'ffmpeg').data.title['zh-CN'])
  assert.equal(get('resource-types', 'presentation').key, 'presentation')
})

test('stop before writing when a relationship is dangling', () => {
  const page = snapshot.entries.find((e) => e.sys.contentType.sys.id === 'page')
  assert.throws(() => planImport({ entries: [page], assets: [] }), /Invalid/)
})
