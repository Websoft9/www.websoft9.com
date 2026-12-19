import assert from 'node:assert/strict'
import { createHtmlCacheConfig, servePublicHtml } from '../cms/src/public-html-cache.ts'

const entries = new Map()
globalThis.caches = {
  default: {
    async match(key) {
      return entries.get(key.url)?.clone()
    },
    async put(key, response) {
      entries.set(key.url, response)
    },
  },
}

const pending = []
const ctx = { waitUntil: (work) => pending.push(work) }
let renders = 0
async function fetchPage(path = '/zh-CN', options = {}) {
  const request = new Request(`https://example.com${path}`, {
    method: options.method,
    headers: { accept: 'text/html', ...options.headers },
  })
  const config = createHtmlCacheConfig(
    {
      PUBLIC_HTML_CACHE_TTL: options.ttl,
      PUBLIC_HTML_CACHE_EXCLUDE: options.exclude,
    },
    options.version ?? 'one',
  )
  const response = await servePublicHtml(request, config, ctx, async () => {
    renders++
    return new Response(options.method === 'HEAD' ? null : '<h1>Website</h1>', {
      status: options.status ?? 200,
      headers: { 'content-type': 'text/html; charset=UTF-8', ...options.responseHeaders },
    })
  })
  await Promise.all(pending.splice(0))
  return response
}

const status = (response) => response.headers.get('x-html-cache')
assert.deepEqual(createHtmlCacheConfig({}, 'v1'), {
  version: 'v1',
  ttl: 300,
  exclude: ['/admin', '/api', '/_next', '/cdn-cgi'],
})
assert.equal(createHtmlCacheConfig({ PUBLIC_HTML_CACHE_TTL: 'invalid' }, 'v1').ttl, 300)
assert.equal(createHtmlCacheConfig({ PUBLIC_HTML_CACHE_TTL: '999999' }, 'v1').ttl, 86400)
assert.equal(createHtmlCacheConfig({ PUBLIC_HTML_CACHE_TTL: '0' }, 'v1').ttl, 0)
assert.deepEqual(
  createHtmlCacheConfig(
    { PUBLIC_HTML_CACHE_EXCLUDE: ' /zh-CN/ticket, /custom/ ' },
    'v1',
  ).exclude,
  ['/admin', '/api', '/_next', '/cdn-cgi', '/zh-CN/ticket', '/custom'],
)

assert.equal(status(await fetchPage()), 'MISS')
const cached = await fetchPage()
assert.equal(status(cached), 'HIT')
assert.match(cached.headers.get('cache-control'), /no-store/)
assert.equal(await cached.text(), '<h1>Website</h1>')
assert.equal(renders, 1)
assert.equal(
  [...entries.values()][0].headers.get('cache-control'),
  'public, max-age=300, s-maxage=300',
)

assert.equal(status(await fetchPage('/en-US')), 'MISS')
assert.equal(status(await fetchPage('/zh-CN', { version: 'two' })), 'MISS')
assert.equal(status(await fetchPage('/zh-CN/ttl-test', { ttl: '120' })), 'MISS')
assert.equal(
  entries
    .get('https://example.com/zh-CN/ttl-test?__html_version=one&__html_scheme=')
    .headers.get('cache-control'),
  'public, max-age=120, s-maxage=120',
)
assert.equal(status(await fetchPage('/zh-CN')), 'HIT')
assert.equal(status(await fetchPage('/zh-CN', { headers: { 'sec-ch-prefers-color-scheme': 'dark' } })), 'MISS')
for (const headers of [
  { cookie: '__prerender_bypass=preview' },
  { authorization: 'Bearer test' },
  { rsc: '1' },
  { 'next-router-prefetch': '1' },
  { 'x-deployment-id': 'previous' },
  { accept: '*/*' },
]) {
  assert.equal(status(await fetchPage('/zh-CN', { headers })), 'BYPASS')
}
assert.equal(status(await fetchPage('/zh-CN?page=2')), 'BYPASS')
assert.equal(status(await fetchPage('/zh-CN', { method: 'HEAD' })), 'BYPASS')
assert.equal(status(await fetchPage('/zh-CN', { ttl: '0' })), 'BYPASS')

assert.equal(
  status(await fetchPage('/', { status: 307, responseHeaders: { location: '/zh-CN' } })),
  'MISS',
)
const redirect = await fetchPage('/', { status: 307, responseHeaders: { location: '/zh-CN' } })
assert.equal(status(redirect), 'HIT')
assert.equal(redirect.headers.get('location'), '/zh-CN')
assert.equal(status(await fetchPage('/demo-a')), 'MISS')

for (const options of [
  { status: 404 },
  { responseHeaders: { 'set-cookie': 'session=test' } },
  { responseHeaders: { 'content-type': 'text/x-component' } },
  { responseHeaders: { vary: 'accept-language' } },
]) {
  assert.equal(status(await fetchPage('/zh-CN/test', options)), 'BYPASS')
}
assert.equal(status(await fetchPage('/zh-CN/test')), 'MISS')
assert.equal(status(await fetchPage('/zh-CN/private', { exclude: '/zh-CN/private' })), null)
for (const path of ['/admin', '/api/media', '/_next/static/chunk.js']) {
  assert.equal(status(await fetchPage(path)), null)
}
console.log('Public HTML cache eligibility, defaults and render bypass passed')
