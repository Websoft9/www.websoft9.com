// Local HTTP integration test against the independently running production build.
import assert from 'node:assert/strict'
import {
  defaultLocale,
  pages,
  locales,
  localLink,
  pathFor,
  safeURL,
} from '../cms/src/data/routes.ts'

const base = `http://127.0.0.1:${Number(process.env.SITE_PORT || 9124)}`
const langFor = (path) => (path === '/zh' || path.startsWith('/zh/') ? 'zh' : 'en')
async function html(path, status = 200, headers = {}) {
  const response = await fetch(base + path, { redirect: 'manual', headers })
  assert.equal(response.status, status, path)
  const text = await response.text()
  if (status === 200) {
    assert.match(text, /<h1[ >]/, path)
    assert.equal(text.match(/<h1[ >]/g)?.length, 1, path)
    assert(text.includes('data-w9="marketing"'), path)
    assert(text.includes('class="site-shell"'), path)
    assert(!text.includes('data-dgst='), path)
    assert(text.includes(`<html lang="${langFor(path)}"`), path)
  }
  return text
}
async function redirectPath(from, status = 308) {
  const response = await fetch(base + from, { redirect: 'manual' })
  assert.equal(response.status, status, from)
  return new URL(response.headers.get('location'), base).pathname
}
assert.equal(safeURL('javascript:alert(1)'), '')
assert.equal(safeURL('//example.org'), '')
assert.equal(pathFor(defaultLocale, ''), '/')
assert.equal(pathFor(defaultLocale, 'awards'), '/awards')
assert.equal(pathFor('zh-CN', ''), '/zh')
assert.equal(pathFor('zh-CN', 'awards'), '/zh/awards')
assert.equal(localLink('zh-CN', '/app-center'), '/zh/apps')
assert.equal(localLink('en-US', '/zh/awards'), '/awards')
for (const locale of locales) {
  const path = (value = '') => pathFor(locale, value)
  const shop = await html(path('shop'), 404)
  assert(!shop.includes('data-preview="shop"'))
  assert(!shop.includes('Add to bag'))
  assert(!shop.includes('加入购物袋'))
  const customerSuccess = await html(path('customer-success'), 404)
  assert(!customerSuccess.includes('data-preview="customer-success"'))
  assert(!customerSuccess.includes('We work with AI. We work with you.'))
  assert(!customerSuccess.includes('我们用 AI 工作，用心与你协作。'))
  const home = await html(path())
  assert(!home.includes(path('customer-success')))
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
  const routes = new Set([
    ...Object.keys(pages).filter(Boolean),
    'blog',
    'case',
    'customers',
    'awards',
    'certificates',
    'events',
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
  for (const route of routes) {
    const body = await html(path(route))
    if (route === 'about-us') {
      assert(!body.includes('data-preview="about"'))
      assert(
        body.includes(
          locale === 'zh-CN'
            ? '让业务在 AI 与人的协作中流畅运行'
            : 'Helping people and AI work together to keep business running smoothly',
        ),
      )
      assert(!body.includes('让小团队也能管好自己的应用和服务器'))
      assert(!body.includes('Helping small teams run their own apps and servers'))
      assert(!body.includes('交付软件之后，谁来照管它？'))
      assert(!body.includes('Who looks after the software once it ships?'))
    }
    if (route === 'customers') assert(body.includes('id="stories"'))
    if (route === 'awards') assert(body.includes('id="awards"'))
    if (route === 'certificates') assert(body.includes('id="certificates"'))
    if (route === 'events') {
      assert(body.includes('id="schedule"'))
      assert(body.includes(path('news/2017yunxi-shenzhen-xinrui')))
      assert(!body.includes('data-preview="events"'))
      assert(!body.includes('设计预览'))
      assert(!body.includes('Design preview'))
      assert(!body.includes('name="robots"'))
    }
    if (route === 'case') {
      assert(body.includes('data-card="case"'))
      assert(!body.includes('class="site-pills"'))
    }
    if (route === 'pricing') assert.equal(body.match(/class="site-plan"/g)?.length, 3)
    if (route === 'demo') assert(body.includes(`href="${path('trialrequest')}"`))
    if (route === 'download') assert(body.includes('site-shell'))
  }
  const apps = await html(path('apps?page=2'))
  assert.equal(apps.match(/data-card="app"/g)?.length, 24)
  for (const [section, card, total, limit] of [
    ['apps', 'app', 384, 24],
    ['resources', 'resource', 123, 12],
  ]) {
    const links = []
    for (let page = 1; page <= Math.ceil(total / limit); page++) {
      const body = await html(path(`${section}?page=${page}`))
      for (const [anchor] of body.matchAll(/<a [^>]+>/g)) {
        if (anchor.includes(`data-card="${card}"`)) links.push(anchor.match(/href="([^"]+)"/)[1])
      }
    }
    assert.equal(links.length, total)
    assert.equal(new Set(links).size, total)
  }
  const search = await html(path('apps?q=wordpress'))
  assert(search.includes(`href="${path('apps/wordpress')}"`))
  assert(!search.includes(`href="${path('apps/redis')}"`))
  console.log(locale, routes.size + 3, 'public routes checked')
}
for (const [from, to, status] of [
  ['/zh-CN/apps/dsh', '/zh/apps/dsh', 308],
  ['/zh/apps/dsh', '/zh/apps/deepseek-harness', 308],
  ['/en-US/apps/deepseek-harness', '/apps/deepseek-harness', 308],
  ['/apps/deepseek-harness', '/apps/dsh', 308],
  ['/zh-CN/blog/automation', '/zh/blog/automation', 308],
  ['/zh/blog/automation', '/zh/solutions/automation', 308],
  ['/en-US/services/cloud/cloud-migration', '/services/cloud/cloud-migration', 308],
  ['/services/cloud/cloud-migration', '/services/cloud-migration', 308],
  ['/zh-CN', '/zh', 308],
  ['/en-US', '/', 308],
  ['/en/awards', '/awards', 308],
  ['/', '/zh', 307],
]) {
  if (status === 307) {
    const response = await fetch(base + from, {
      redirect: 'manual',
      headers: { 'cf-ipcountry': 'CN' },
    })
    assert.equal(response.status, 307, from)
    assert.equal(new URL(response.headers.get('location'), base).pathname, to)
  } else {
    assert.equal(await redirectPath(from, status), to)
  }
}
await html('/apps/category/no-such-category', 404)
await html('/apps?page=-1', 404)
await html('/fr/apps', 404)
assert.equal((await fetch(base + '/api/content-reviews')).status, 403)
console.log('Aliases, language boundaries, not-found handling and review access passed')
