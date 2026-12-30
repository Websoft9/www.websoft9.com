// Local HTTP integration test against the independently running production build.
import assert from 'node:assert/strict'
import { pages, locales, localLink, safeURL } from '../cms/src/data/routes.ts'

const base = `http://127.0.0.1:${Number(process.env.SITE_PORT || 9124)}`
async function html(path, status = 200) {
  const response = await fetch(base + path, { redirect: 'manual' })
  assert.equal(response.status, status, path)
  const text = await response.text()
  if (status === 200) {
    assert.match(text, /<h1[ >]/, path)
    assert.equal(text.match(/<h1[ >]/g)?.length, 1, path)
    assert(text.includes('data-w9="marketing"'), path)
    assert(text.includes('class="site-shell"'), path)
    assert(!text.includes('data-dgst='), path)
    assert(text.includes(`<html lang="${path.split('/')[1]}"`), path)
  }
  return text
}
assert.equal(safeURL('javascript:alert(1)'), '')
assert.equal(safeURL('//example.org'), '')
assert.equal(localLink('zh-CN', '/app-center'), '/zh-CN/apps')
for (const locale of locales) {
  const home = await html('/' + locale)
  const file = home.match(/src="(\/api\/media\/file\/[a-z0-9]+\.webp)"/)?.[1]
  assert(file)
  const image = await fetch(base + file)
  assert.equal(image.status, 200)
  assert.equal(image.headers.get('content-type'), 'image/webp')
  assert.equal(image.headers.get('accept-ranges'), 'bytes')
  const etag = image.headers.get('etag')
  assert(etag)
  assert.equal((await fetch(base + file, { headers: { 'if-none-match': etag } })).status, 304)
  const partial = await fetch(base + file, { headers: { range: 'bytes=0-15' } })
  assert.equal(partial.status, 206)
  assert.equal((await partial.arrayBuffer()).byteLength, 16)
  const paths = new Set([
    ...Object.keys(pages).filter(Boolean),
    'blog',
    'case',
    'news',
    'video',
    'case/mingdao',
    'solutions/automation',
    'apps/python',
    'apps/category/python',
    'apps/tag/ai',
    'services/cloud-migration',
    'demand/cloud-migration',
  ])
  for (const path of paths) {
    const body = await html(`/${locale}/${path}`)
    if (path === 'pricing') assert.equal(body.match(/class="site-plan"/g)?.length, 3)
    if (path === 'demo') assert(body.includes(`href="/${locale}/trialrequest"`))
    if (path === 'download') assert(body.includes('site-shell'))
  }
  const apps = await html(`/${locale}/apps?page=2`)
  assert.equal(apps.match(/data-card="app"/g)?.length, 24)
  for (const [section, card, total, limit] of [
    ['apps', 'app', 384, 24],
    ['resources', 'resource', 123, 12],
  ]) {
    const links = []
    for (let page = 1; page <= Math.ceil(total / limit); page++) {
      const body = await html(`/${locale}/${section}?page=${page}`)
      for (const [anchor] of body.matchAll(/<a [^>]+>/g)) {
        if (anchor.includes(`data-card="${card}"`)) links.push(anchor.match(/href="([^"]+)"/)[1])
      }
    }
    assert.equal(links.length, total)
    assert.equal(new Set(links).size, total)
  }
  const search = await html(`/${locale}/apps?q=wordpress`)
  assert(search.includes(`href="/${locale}/apps/wordpress"`))
  assert(!search.includes(`href="/${locale}/apps/redis"`))
  console.log(locale, paths.size + 3, 'public routes checked')
}
for (const [from, to] of [
  ['/zh-CN/apps/dsh', '/zh-CN/apps/deepseek-harness'],
  ['/en-US/apps/deepseek-harness', '/en-US/apps/dsh'],
  ['/zh-CN/blog/automation', '/zh-CN/solutions/automation'],
  ['/en-US/services/cloud/cloud-migration', '/en-US/services/cloud-migration'],
]) {
  const r = await fetch(base + from, { redirect: 'manual' })
  assert.equal(r.status, 308, from)
  assert.equal(new URL(r.headers.get('location'), base).pathname, to)
}
await html('/en-US/apps/category/no-such-category', 404)
await html('/en-US/apps?page=-1', 404)
await html('/fr-FR/apps', 404)
assert.equal((await fetch(base + '/api/content-reviews')).status, 403)
console.log('Aliases, language boundaries, not-found handling and review access passed')
