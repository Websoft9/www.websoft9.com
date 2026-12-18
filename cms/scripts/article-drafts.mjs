import { getPlatformProxy } from 'wrangler'
import { spawn } from 'node:child_process'
import { fromMarkdown } from 'mdast-util-from-markdown'
import { readFile, writeFile } from 'node:fs/promises'
import assert from 'node:assert/strict'

const path = '.wrangler/translation-drafts.json'
const articles = JSON.parse(
  await readFile('../contentful/2026-12-12/export.json', 'utf8'),
).entries.filter((e) => e.sys.contentType.sys.id === 'blog')
const texts = []
const sources = []
for (const { fields } of articles) {
  const text = fields.content?.['zh-CN'] || fields.content?.['en-US']
  if (
    !text ||
    !/[一-鿿]/.test(text) ||
    (!/[一-鿿]/.test(fields.content?.['en-US'] || '') && fields.content?.['en-US'])
  )
    continue
  const ranges = []
  function collect(node) {
    if (node.type === 'text' && /[一-鿿]/.test(node.value)) {
      ranges.push([node.position.start.offset, node.position.end.offset, texts.length])
      texts.push(node.value)
    }
    node.children?.forEach(collect)
  }
  collect(fromMarkdown(text))
  sources.push({ slug: fields.slug['en-US'], text, ranges })
}
if (process.argv[2] !== '--store') {
  const processMT = spawn('python3', ['scripts/translate.py', process.argv[2]], {
    stdio: ['pipe', 'pipe', 'inherit'],
  })
  let output = ''
  processMT.stdout.setEncoding('utf8').on('data', (chunk) => (output += chunk))
  const completed = new Promise((resolve, reject) => {
    processMT.on('error', reject)
    processMT.on('close', resolve)
  })
  processMT.stdin.end(JSON.stringify(texts))
  assert.equal(await completed, 0)
  const translated = JSON.parse(output)
  assert.equal(texts.length, translated.length)
  const drafts = sources.map(({ slug, text, ranges }) => {
    let proposal = text
    for (const [start, end, index] of ranges.reverse())
      proposal = proposal.slice(0, start) + translated[index] + proposal.slice(end)
    return { slug, proposal }
  })
  await writeFile(path, JSON.stringify(drafts, null, 2))
  console.log('Offline article drafts', drafts.length)
} else {
  const drafts = JSON.parse(await readFile(path, 'utf8'))
  const proxy = await getPlatformProxy({ remoteBindings: false })
  try {
    assert.equal(proxy.env.CMS_ENV, 'dev')
    const db = proxy.env.D1
    let count = 0
    for (const draft of drafts) {
      const { slug, proposal } = draft
      const subject = `resources / ${slug} / content / en-US / translation`
      const clean = proposal.replace(/^▁/gm, '').replace(/▁/g, ' ')
      if (proposal !== clean) {
        // Repair only exact, untouched proposals from the older decoder.
        await db
          .prepare(
            `UPDATE content_reviews SET proposal=? WHERE subject=? AND status='in-review' AND proposal=? AND decision IS NULL`,
          )
          .bind(clean, subject, proposal)
          .run()
        draft.proposal = clean
      }
      // Drafts remain private until an editor verifies and applies them to a resource.
      const result = await db
        .prepare(
          `UPDATE content_reviews SET proposal=?,status='in-review' WHERE subject=? AND decision IS NULL AND
          ((status='open' AND COALESCE(proposal,'')='') OR (status='in-review' AND proposal LIKE '**English summary**%'))`,
        )
        .bind(clean, subject)
        .run()
      count += result.meta.changes
    }
    await writeFile(path, JSON.stringify(drafts, null, 2))
    console.log(`${count} drafts added to the review queue`)
  } finally {
    await proxy.dispose()
  }
}
