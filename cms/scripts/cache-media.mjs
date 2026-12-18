import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { createHash } from 'node:crypto'
import { mkdir, readFile, writeFile, stat } from 'node:fs/promises'
import sharp from 'sharp'
import { fromMarkdown } from 'mdast-util-from-markdown'

const cache = '.wrangler/images'
await mkdir(cache, { recursive: true })
const snapshot = JSON.parse(await readFile('../contentful/2026-12-12/export.json', 'utf8'))
const urls = new Map()
function add(raw, title, logo = false) {
  if (!raw || /\.mp4$/i.test(raw)) return
  const url = new URL(raw, 'https://libs.websoft9.com')
  if (
    ![
      'libs.websoft9.com',
      'libs-websoft9-com.oss-cn-qingdao.aliyuncs.com',
      'kmknkk.oss-cn-beijing.aliyuncs.com',
      'cn.vuejs.org',
      'blog.websoft9.com',
      'images.ctfassets.net',
      'images.unsplash.com',
      'raw.githubusercontent.com',
      'github.com',
      'docs.djangoproject.com',
      'www.deepseek.com',
      'img.alicdn.com',
      'rethinkdb.com',
      'www.instructure.com',
      'www.jfrogchina.com',
      'docs.affine.pro',
      'ps.w.org',
      'langfuse.com',
      'www.inngest.com',
      'nextjs.org',
      'docs.timescale.com',
      'qdrant.tech',
    ].includes(url.hostname) ||
    url.username ||
    url.password ||
    url.port
  )
    return
  url.protocol = 'https:'
  const name = createHash('sha256').update(url.href).digest('hex').slice(0, 32) + '.webp'
  urls.set(raw, { raw, url: url.href, name, title: title || url.hostname, logo })
}
for (const { fields } of snapshot.entries) {
  function inline(node) {
    if (node.type === 'image' && /^https?:\/\//.test(node.url) && !urls.has(node.url))
      add(node.url, node.alt || fields.title?.['en-US'])
    node.children?.forEach(inline)
  }
  for (const field of ['content', 'overview', 'description']) {
    for (const text of Object.values(fields[field] ?? {}))
      if (typeof text === 'string' && text.includes('![')) inline(fromMarkdown(text))
  }
  for (const key of [
    'imageurl',
    'image',
    'featureImage',
    'pictureUrl',
    'backgourdImage',
    'media',
    'images',
    'screenshots',
  ]) {
    for (const value of Object.values(fields[key] ?? {}).flat())
      add(
        typeof value === 'string' ? value : value.value,
        fields.title?.['en-US'],
        key === 'imageurl',
      )
  }
}
for (const { fields } of snapshot.assets)
  for (const file of Object.values(fields.file)) add('https:' + file.url, fields.title['en-US'])
const jobs = [...new Map([...urls.values()].map((item) => [item.name, item])).values()]
const download = promisify(execFile)
async function worker() {
  while (jobs.length) {
    const item = jobs.shift()
    const path = `${cache}/${item.name}`
    if (await stat(path).catch(() => null)) continue
    try {
      const redirects = /^https:\/\/(github.com|docs.timescale.com)\//.test(item.url)
        ? ['-L', '--max-redirs', '2']
        : []
      const { stdout } = await download(
        'curl',
        [
          '-fsS',
          ...redirects,
          '--max-time',
          '20',
          '--max-filesize',
          '16000000',
          '--proto',
          '=https',
          '--',
          item.url,
        ],
        { encoding: 'buffer', maxBuffer: 16000000 },
      )
      const size = item.logo ? 448 : 1440
      // The historical AWS guide is a single 2160 x 19200 infographic.
      const bytes = await sharp(stdout, { limitInputPixels: 42000000 })
        .rotate()
        .resize(size, size, { fit: 'inside', withoutEnlargement: true })
        .webp({ quality: 85 })
        .toBuffer()
      await writeFile(path, bytes)
    } catch (error) {
      console.warn(item.url, error.message.slice(-100))
    }
  }
}
await Promise.all(Array.from({ length: 8 }, worker))
const manifest = []
for (const item of urls.values()) {
  const path = `${cache}/${item.name}`
  if (await stat(path).catch(() => null)) {
    const { width, height } = await sharp(path).metadata()
    Object.assign(item, { width, height })
  }
  manifest.push(item)
}
await writeFile(`${cache}/manifest.json`, JSON.stringify(manifest, null, 2))
console.log(`Converted ${manifest.filter((m) => m.width).length}/${manifest.length} URLs`)
