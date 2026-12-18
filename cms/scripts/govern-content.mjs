import { readFile, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
import { getPlatformProxy } from 'wrangler'
import { planImport } from './contentful-model.mjs'
import {
  productCopy,
  serviceCopy,
  introductions,
  directoryCopy,
  featureCopy,
  sectionCopy,
  shortCopy,
} from './editorial-copy.mjs'
import { titles } from './article-titles.mjs'

const en = 'en-US',
  zh = 'zh-CN'
export function editorialPlan(docs, report) {
  const rows = [...docs.values()]
  const changes = new Map(),
    issues = new Map()
  const han = (text) => /[\u4e00-\u9fff]/.test(text || '')
  function issue(doc, kind, fieldName, language, evidence, proposal = '') {
    const subject = [doc.collection, doc.key, fieldName, language, kind].join(' / ')
    issues.set(subject, { subject, doc, kind, fieldName, language, evidence, proposal })
  }
  function edit(doc, field, locale, value) {
    if (!value || value === doc.data[field]?.[locale]) return
    const before = doc.data[field]?.[locale] ?? null
    const key = `${doc.id}:${field}:${locale}`
    changes.set(key, { doc, field, locale, before, value })
    issue(
      doc,
      'translation',
      field,
      locale,
      { before, source: doc.data[field]?.[locale === zh ? en : zh] ?? null },
      value,
    )
  }
  function english(doc, field, value) {
    const source = doc.data[field]?.[en]
    if (!value) return
    if (han(source) && !doc.data[field]?.[zh]) edit(doc, field, zh, source)
    if (!source || han(source)) edit(doc, field, en, value)
  }
  for (const doc of rows) {
    const { collection, key, data } = doc
    if (collection === 'sections')
      sectionCopy[key]?.forEach((s, i) => edit(doc, i ? 'subtitle' : 'title', en, s))
    if (collection === 'features')
      english(
        doc,
        'description',
        featureCopy[Object.keys(featureCopy).find((p) => key.startsWith(p))],
      )
    if (collection === 'pages' && key === 'Index')
      edit(doc, 'title', en, 'Open-source application hosting')
    if (collection === 'products') {
      if (key === 'discuzq') {
        english(doc, 'summary', 'A cross-platform community publishing tool.')
        english(
          doc,
          'description',
          'DiscuzQ combines community publishing and monetization features with WeChat integration and mobile interactions.',
        )
      }
      if (key === 'websoft9')
        english(
          doc,
          'description',
          'Websoft9 provides application templates for analytics, AI, websites, enterprise operations, design, low-code development and databases.',
        )
      productCopy[key]?.forEach((value, i) =>
        edit(doc, ['title', 'summary', 'overview', 'description'][i], zh, value),
      )
    }
    if (collection === 'services')
      serviceCopy[key].forEach((s, i) => english(doc, ['summary', 'overview', 'buyRemark'][i], s))
    if (collection === 'resources') {
      shortCopy[Object.keys(shortCopy).find((p) => key.startsWith(p))]?.forEach((s, i) =>
        english(doc, i ? 'description' : 'subTitle', s),
      )
      if (han(data.title[en])) {
        const prefix = Object.keys(titles)
          .filter((p) => key.startsWith(p))
          .sort((a, b) => b.length - a.length)[0]
        assert(prefix, `Missing article title ${key}`)
        english(doc, 'title', titles[prefix])
      }
      if (introductions[key])
        english(doc, 'content', `**English summary**\n\n${introductions[key]}`)
      else if (han(data.content?.[en]))
        issue(doc, 'translation', 'content', en, {
          note: 'Source contains Chinese prose under en-US. Review the full article.',
        })
      if (key === 'martech')
        english(
          doc,
          'description',
          'Tools for managing B2B marketing content from product data and authoring through distribution and reporting.',
        )
      if (key === 'digital-supply-chain')
        english(
          doc,
          'subTitle',
          'Connecting manufacturers, suppliers and customers through shared data.',
        )
      if (key === 'department-level-organizational-innovation')
        english(
          doc,
          'subTitle',
          'Give departments room to test digital workflows within enterprise requirements.',
        )
      if (!data.description?.[en] && data.description?.[zh])
        english(doc, 'description', introductions[key])
      if (!data.description?.[zh] && data.description?.[en])
        edit(
          doc,
          'description',
          zh,
          key === 'nantong-stalford-international-school-website-service'
            ? '思德茀双语学校通过 WordPress 建立多语言网站，服务不同语言的家庭。'
            : 'Elmo 与 Websoft9 合作，为中国市场提供工业产品的内容营销和网站支持。',
        )
    }
    if (collection === 'assets' && data.description?.[en]?.startsWith('办公室照片'))
      english(doc, 'description', `Office photo ${data.description[en].slice(-1)}`)
    if (collection === 'organizations' && key === 'mingdao') {
      english(doc, 'description', 'A low-code platform for building custom business applications.')
      english(
        doc,
        'content',
        'Mingdao provides a low-code application platform for sales, HR, operations and procurement. APIs and webhooks connect applications with existing business data.',
      )
    }
    if (collection === 'organizations' && key === 'diamond3')
      english(
        doc,
        'content',
        'Hunan Diamond3 provides digital transformation consulting for small and medium-sized businesses.',
      )
    if (collection === 'people' && key === 'wangguofeng')
      english(
        doc,
        'description',
        'Wang Guofeng was born in Ningxiang, Hunan, in 1966. He studied mechanical engineering and business administration.',
      )
    if (collection === 'catalogs' && key === 'industrial-design')
      english(doc, 'description', 'Software for industrial design.')
  }
  for (const { id, target, locale } of report.missingCopy) {
    const doc = docs.get(id)
    if (locale === en && Object.hasOwn(directoryCopy, doc.key))
      edit(doc, target, en, directoryCopy[doc.key])
    if (!changes.has(`${id}:${target}:${locale}`))
      issue(
        doc,
        'translation',
        target,
        locale,
        { source: doc.data[target] },
        doc.collection === 'licenses' ? 'Retain the source license text pending legal review.' : '',
      )
  }
  for (const { id, field, values } of report.conflicts)
    issue(
      docs.get(id),
      'conflict',
      field,
      'shared',
      values,
      'Keep the default source value until the owner confirms a change.',
    )
  for (const { id, target } of report.repeatedCopy)
    issue(docs.get(id), 'duplicate-copy', target, 'shared', {
      note: 'Identical source wording across locales.',
    })
  for (const { key, amounts } of report.prices)
    issue(
      rows.find((d) => d.key === key && d.collection === 'services'),
      'pricing',
      'offers',
      'shared',
      amounts,
      'Confirm market and currency before entering an offer.',
    )
  for (const id of report.changedSincePublication)
    issue(docs.get(id), 'publication', 'snapshot', 'shared', {
      note: 'Content changed after the last Contentful publication.',
    })
  return { changes, issues, issue, rows }
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { docs, report } = planImport(
    JSON.parse(await readFile('../contentful/2026-12-12/export.json', 'utf8')),
  )
  const { changes, issues, issue, rows } = editorialPlan(docs, report)
  const proxy = await getPlatformProxy({ remoteBindings: false })
  try {
    assert.equal(proxy.env.CMS_ENV, 'dev')
    const binding = proxy.env.D1
    // Build statements lazily: Wrangler creates RPC handles on prepare and bind.
    const db = {
      prepare: (sql) => ({
        bind:
          (...values) =>
          () =>
            binding.prepare(sql).bind(...values),
      }),
      batch: (batch) => binding.batch(batch.map((prepare) => prepare())),
    }
    for (const collection of Object.keys(report.counts)) {
      const table = collection.replaceAll('-', '_')
      for (const row of (
        await binding
          .prepare(`SELECT id, contentful_id FROM ${table} WHERE contentful_id IS NOT NULL`)
          .all()
      ).results) {
        const doc = docs.get(row.contentful_id)
        if (doc && doc.collection === collection) Object.assign(doc, { payloadId: row.id, table })
      }
    }
    assert(
      rows.every((d) => d.payloadId),
      'Run the local Contentful import first',
    )
    const writes = []
    for (const doc of rows.filter(
      (d) => d.collection === 'assets' && d.data.description?.[en]?.startsWith('办公室照片'),
    )) {
      writes.push(
        db
          .prepare('INSERT OR IGNORE INTO assets_locales (_parent_id,_locale,title) VALUES (?,?,?)')
          .bind(doc.payloadId, zh, doc.data.description[en]),
      )
    }
    for (const { doc, locale, field, before, value } of changes.values()) {
      const col = field.replace(/[A-Z]/g, (c) => '_' + c.toLowerCase())
      assert(
        [
          'title',
          'summary',
          'description',
          'overview',
          'buy_remark',
          'content',
          'subtitle',
          'sub_title',
        ].includes(col),
      )
      // Guard every write against the exact seed text. Preserve later editorial changes.
      writes.push(
        db
          .prepare(
            `UPDATE ${doc.table}_locales SET ${col}=? WHERE _parent_id=? AND _locale=? AND COALESCE(${col},'')=COALESCE(?,'')`,
          )
          .bind(value, doc.payloadId, locale, before),
      )
    }
    for (const [key, category] of [
      ['outline', 'kms'],
      ['ffmpeg', 'media-system'],
    ]) {
      const doc = rows.find((d) => d.collection === 'products' && d.key === key)
      const cat = rows.find((d) => d.collection === 'catalogs' && d.key === category)
      issue(
        doc,
        'classification',
        'catalogs',
        'shared',
        { before: [] },
        `Assigned ${category} based on product function.`,
      )
      writes.push(
        db
          .prepare(
            `INSERT INTO products_rels (parent_id, path, "order", catalogs_id) SELECT ?, 'catalogs', 1, ? WHERE NOT EXISTS (SELECT 1 FROM products_rels WHERE parent_id=? AND path='catalogs')`,
          )
          .bind(doc.payloadId, cat.payloadId, doc.payloadId),
      )
    }
    const pending = []
    for (const { subject, doc, kind, fieldName, language, evidence, proposal } of issues.values()) {
      pending.push(
        db
          .prepare(
            `INSERT OR IGNORE INTO content_reviews (subject,kind,language,field_name,evidence,proposal,status) VALUES (?,?,?,?,?,?,?)`,
          )
          .bind(
            subject,
            kind,
            language,
            fieldName,
            JSON.stringify(evidence),
            proposal,
            proposal ? 'in-review' : 'open',
          ),
      )
      pending.push(
        db
          .prepare(
            `INSERT INTO content_reviews_rels (parent_id,path,${doc.table}_id) SELECT id,'document',? FROM content_reviews WHERE subject=? AND NOT EXISTS (SELECT 1 FROM content_reviews_rels WHERE parent_id=content_reviews.id AND path='document')`,
          )
          .bind(doc.payloadId, subject),
      )
    }
    for (const batch of [pending, writes]) {
      let n = 0
      for (let i = 0; i < batch.length; i += 8)
        for (const result of await db.batch(batch.slice(i, i + 8))) n += result.meta.changes
      console.log(
        `${n} changes for ${batch === pending ? 'review records and links' : 'localized copy and classification'}`,
      )
    }
    const errors = []
    const checks = [...changes.values()].map(({ doc, locale, field, value }) => {
      const col = field.replace(/[A-Z]/g, (c) => '_' + c.toLowerCase())
      return db
        .prepare(`SELECT 1 FROM ${doc.table}_locales WHERE _parent_id=? AND _locale=? AND ${col}=?`)
        .bind(doc.payloadId, locale, value)
    })
    const labels = [...changes.keys()]
    for (let i = 0; i < checks.length; i += 8)
      (await db.batch(checks.slice(i, i + 8))).forEach((result, j) => {
        if (!result.results.length) errors.push(labels[i + j])
      })
    await writeFile(
      '.wrangler/editorial-report.json',
      JSON.stringify({ translations: changes.size, issues: issues.size, errors }, null, 2),
    )
    console.log({ translations: changes.size, issues: issues.size, errors: errors.slice(0, 10) })
    if (errors.length) process.exitCode = 1
  } finally {
    await proxy.dispose()
  }
}
