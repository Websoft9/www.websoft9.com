import { readFile } from 'node:fs/promises'
import { getPlatformProxy } from 'wrangler'
import assert from 'node:assert/strict'

const cache = '.wrangler/images'
const manifest = JSON.parse(await readFile(`${cache}/manifest.json`, 'utf8'))
const proxy = await getPlatformProxy({ configPath: 'wrangler.jsonc', remoteBindings: false })
try {
  const { CMS_ENV, D1, R2 } = proxy.env
  assert.equal(CMS_ENV, 'dev')
  const media = new Map(
    (await D1.prepare('SELECT id, filename FROM media').all()).results.map((m) => [
      m.filename,
      m.id,
    ]),
  )
  const jobs = [...new Map(manifest.filter((m) => m.width).map((m) => [m.name, m])).values()]
  const count = jobs.length
  async function store() {
    while (jobs.length) {
      const { name, width, height, raw, title } = jobs.shift()
      assert.match(name, /^[a-f0-9]{32}\.webp$/)
      if (media.has(name) && (await R2.head(name))) continue
      const bytes = await readFile(`${cache}/${name}`)
      await R2.put(name, bytes, {
        httpMetadata: {
          contentType: 'image/webp',
          cacheControl: 'public, max-age=31536000, immutable',
        },
      })
      if (!media.has(name)) {
        const row = await D1.prepare(
          `INSERT INTO media (alt,source_url,filename,url,mime_type,filesize,width,height,_stored)
          VALUES (?,?,?,?,'image/webp',?,?,?,1) RETURNING id`,
        )
          .bind(title, raw, name, `/api/media/file/${name}`, bytes.length, width, height)
          .first()
        media.set(name, row.id)
      }
    }
  }
  await Promise.all(Array.from({ length: 5 }, store))
  const links = manifest
    .filter((m) => media.has(m.name))
    .map((m) =>
      D1.prepare('UPDATE assets_locales SET file_id=? WHERE url=? AND file_id IS NULL').bind(
        media.get(m.name),
        m.raw,
      ),
    )
  for (let i = 0; i < links.length; i += 50) await D1.batch(links.slice(i, i + 50))
  console.log(
    `${count} optimized files in local R2`,
    await D1.prepare(
      'SELECT count(*) as linked FROM assets_locales WHERE file_id IS NOT NULL',
    ).first(),
  )
} finally {
  await proxy.dispose()
}
