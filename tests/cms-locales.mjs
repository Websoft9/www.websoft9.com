// Run from cms/ with node --import tsx ../tests/cms-locales.mjs.
import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { createRequire } from 'node:module'
import { collections, localization } from '../cms/src/collections/index.ts'
import { migrations } from '../cms/src/migrations/index.ts'

const resolve = createRequire(new URL('../cms/package.json', import.meta.url)).resolve
const { getPlatformProxy } = await import(resolve('wrangler'))
const { sqliteD1Adapter, sql } = await import(resolve('@payloadcms/db-d1-sqlite'))
const { buildConfig, getPayload } = await import(resolve('payload'))
const proxy = await getPlatformProxy({ persist: false, remoteBindings: false })
try {
  const config = buildConfig({
    collections,
    localization,
    secret: randomUUID(),
    db: sqliteD1Adapter({ binding: proxy.env.D1, push: false }),
    typescript: { autoGenerate: false },
  })
  const payload = await getPayload({ config })
  const db = payload.db.drizzle
  await migrations[0].up({ db })
  await db.run(
    sql`INSERT INTO catalogs (id, key, parent_id) VALUES (1, 'root', NULL), (2, 'data', 1)`,
  )
  await db.run(sql`INSERT INTO products (id, key) VALUES (1, 'legacy')`)
  await db.run(
    sql`INSERT INTO products_locales (_parent_id, _locale, title) VALUES (1, 'en-US', 'Legacy')`,
  )
  await db.run(
    sql`INSERT INTO catalogs_rels (parent_id, path, products_id) VALUES (2, 'products', 1)`,
  )
  await migrations[1].up({ db })
  await migrations[2].up({ db })
  await migrations[3].up({ db })
  const routeIndexes = (
    await proxy.env.D1.prepare(
      "SELECT name FROM sqlite_master WHERE type = 'index' AND name IN ('products_locales_route_slug_idx', 'resources_locales_route_slug_idx') ORDER BY name",
    ).all()
  ).results.map((row) => row.name)
  assert.deepEqual(routeIndexes, [
    'products_locales_route_slug_idx',
    'resources_locales_route_slug_idx',
  ])
  const old = await payload.findByID({ collection: 'products', id: 1, depth: 0 })
  assert.deepEqual(old.catalogs, [2])
  const tag = await payload.create({
    overrideAccess: true,
    collection: 'tags',
    data: { key: 'db', title: 'Database' },
  })
  await payload.update({
    overrideAccess: true,
    collection: 'tags',
    id: tag.id,
    locale: 'zh-CN',
    data: { title: '数据库' },
  })
  const product = await payload.create({
    overrideAccess: true,
    collection: 'products',
    data: {
      key: 'demo',
      routeSlug: 'example-en',
      title: 'Example',
      summary: 'Fallback',
      topics: [tag.id],
      faq: [{ question: 'Why?', answer: 'Example' }],
    },
  })
  await payload.update({
    overrideAccess: true,
    collection: 'products',
    id: product.id,
    locale: 'zh-CN',
    data: {
      routeSlug: 'example-zh',
      title: '示例',
      faq: [{ question: '为什么？', answer: '示例' }],
    },
  })
  const byZhSlug = await payload.find({
    collection: 'products',
    locale: 'zh-CN',
    overrideAccess: false,
    where: { or: [{ key: { equals: 'missing' } }, { routeSlug: { equals: 'example-zh' } }] },
    limit: 1,
    pagination: false,
  })
  assert.equal(byZhSlug.docs[0]?.id, product.id)
  const bySharedKey = await payload.find({
    collection: 'products',
    locale: 'zh-CN',
    overrideAccess: false,
    where: { or: [{ key: { equals: 'demo' } }, { routeSlug: { equals: 'missing' } }] },
    limit: 1,
    pagination: false,
  })
  assert.equal(bySharedKey.docs[0]?.id, product.id)
  const query = { collection: 'products', id: product.id, locale: 'zh-CN', depth: 1 }
  const zh = await payload.findByID(query)
  assert.equal(zh.title, '示例')
  assert.equal(zh.topics[0].title, '数据库')
  assert.equal(zh.faq[0].question, '为什么？')
  assert.equal(zh.summary, 'Fallback')
  assert.ok(!(await payload.findByID({ ...query, fallbackLocale: false })).summary)
  const en = await payload.findByID({ ...query, locale: 'en-US' })
  assert.equal(en.title, 'Example')
  assert.equal(en.topics[0].title, 'Database')
  assert.equal(en.faq[0].question, 'Why?')
  const section = await payload.create({
    overrideAccess: true,
    collection: 'sections',
    data: { key: 'hero', title: 'Welcome', items: [{ relationTo: 'products', value: product.id }] },
  })
  await payload.update({
    overrideAccess: true,
    collection: 'sections',
    id: section.id,
    locale: 'zh-CN',
    data: { title: '欢迎', buttons: [{ label: '查看', url: '/apps' }] },
  })
  const page = await payload.create({
    overrideAccess: true,
    collection: 'pages',
    data: { key: 'Index', title: 'Home', sections: [section.id] },
  })
  const home = await payload.findByID({
    collection: 'pages',
    id: page.id,
    locale: 'zh-CN',
    depth: 2,
  })
  assert.equal(home.sections[0].title, '欢迎')
  assert.equal(home.sections[0].buttons[0].label, '查看')
  assert.equal(home.sections[0].items[0].value.title, '示例')
  await assert.rejects(payload.find({ collection: 'content-reviews', overrideAccess: false }), {
    status: 403,
  })
  const editor = await payload.create({
    collection: 'users',
    overrideAccess: true,
    data: { email: 'reviewer@example.org', password: randomUUID() },
  })
  const user = { ...editor, collection: 'users' }
  const resource = await payload.create({
    collection: 'resources',
    user,
    data: { slug: 'example', title: 'Example', content: 'Original' },
  })
  const review = await payload.create({
    collection: 'content-reviews',
    user,
    data: {
      subject: 'Article body',
      kind: 'translation',
      fieldName: 'content',
      language: 'en-US',
      document: { relationTo: 'resources', value: resource.id },
      proposal: 'Reviewed text',
    },
  })
  const approval = { collection: 'content-reviews', id: review.id, user }
  await assert.rejects(
    payload.update({ ...approval, data: { status: 'approved' } }),
    /decision note/,
  )
  const signed = await payload.update({
    ...approval,
    depth: 0,
    data: { status: 'approved', decision: 'Checked', applyArticle: true },
  })
  assert.equal(signed.reviewer, user.id)
  assert.equal(
    (await payload.findByID({ collection: 'resources', id: resource.id })).content,
    'Reviewed text',
  )
  await migrations[3].down({ db })
  await migrations[2].down({ db })
  await migrations[1].down({ db })
  assert.equal(
    (await proxy.env.D1.prepare('SELECT count(*) AS n FROM products_locales').first()).n,
    3,
  )
  assert.deepEqual((await proxy.env.D1.prepare('PRAGMA foreign_key_check').all()).results, [])
  console.log('Payload bilingual D1 checks passed')
} finally {
  await proxy.dispose()
}
