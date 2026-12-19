import assert from 'node:assert/strict'
import { servePublicHtml } from '../cms/src/public-html-cache.ts'

const entries = new Map()
globalThis.caches = {
  default: {
    async match(key) {
      return entries.get(key.url)?.clone()
    },
    async put(key, response) {
      assert.match(response.headers.get('cache-control'), /s-maxage=60/)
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
  const response = await servePublicHtml(request, options.version ?? 'one', ctx, async () => {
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
assert.equal(status(await fetchPage()), 'MISS')
const cached = await fetchPage()
assert.equal(status(cached), 'HIT')
assert.match(cached.headers.get('cache-control'), /no-store/)
assert.equal(await cached.text(), '<h1>Website</h1>')
assert.equal(renders, 1)

assert.equal(status(await fetchPage('/en-US')), 'MISS')
assert.equal(status(await fetchPage('/zh-CN', { version: 'two' })), 'MISS')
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

for (const options of [
  { status: 404 },
  { status: 308, responseHeaders: { location: '/en-US' } },
  { responseHeaders: { 'set-cookie': 'session=test' } },
  { responseHeaders: { 'content-type': 'text/x-component' } },
  { responseHeaders: { vary: 'accept-language' } },
]) {
  assert.equal(status(await fetchPage('/zh-CN/test', options)), 'BYPASS')
}
assert.equal(status(await fetchPage('/zh-CN/test')), 'MISS')
for (const path of ['/admin', '/api/media', '/_next/static/chunk.js']) {
  assert.equal(status(await fetchPage(path)), null)
}
console.log('Public HTML cache eligibility and render bypass passed')
