#!/usr/bin/env node
// Export Contentful data models and content.
// Models: config/contentful/ (tracked in the project)
// Data:   data/.worker/contentful/

import fs from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'

const projectRoot = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..')
const MODEL_DIR = path.join(projectRoot, 'config', 'contentful')
const DATA_ROOT = process.env.WORKER_DATA_DIR || path.join(projectRoot, 'data', '.worker')
const DATA_DIR = path.join(DATA_ROOT, 'contentful')

async function loadEnv() {
  const candidates = [
    path.join(projectRoot, '.secrets', '.env.contentful'),
    path.join(projectRoot, 'config', 'connectors', 'contentful.env'),
  ]
  for (const file of candidates) {
    try {
      const text = await fs.readFile(file, 'utf8')
      for (const line of text.split(/\r?\n/)) {
        const trimmed = line.trim()
        if (!trimmed || trimmed.startsWith('#')) continue
        const index = trimmed.indexOf('=')
        if (index < 0) continue
        const key = trimmed.slice(0, index).trim()
        const value = trimmed.slice(index + 1).trim()
        if (!process.env[key]) process.env[key] = value
      }
      if (process.env.CONTENTFUL_MANAGEMENT_TOKEN) break
    } catch (error) {
      if (error.code !== 'ENOENT') throw error
    }
  }
}

const env = {
  spaceId: '',
  environment: '',
  token: '',
}

async function api(pathname, query = {}) {
  const url = new URL(`https://api.contentful.com/spaces/${env.spaceId}${pathname}`)
  for (const [key, value] of Object.entries(query)) url.searchParams.set(key, String(value))
  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${env.token}`,
      'Content-Type': 'application/vnd.contentful.management.v1+json',
    },
  })
  if (!response.ok) {
    const body = await response.text()
    throw new Error(`${response.status} ${url.pathname}${url.search}: ${body.slice(0, 500)}`)
  }
  return response.json()
}

async function paginate(pathname, query = {}) {
  const limit = 1000
  const items = []
  let skip = 0
  let total = Infinity
  while (skip < total) {
    const data = await api(pathname, { ...query, limit, skip })
    total = data.total ?? data.items?.length ?? 0
    const page = data.items ?? []
    items.push(...page)
    if (page.length === 0) break
    skip += page.length
  }
  return items
}

async function writeJson(file, value) {
  await fs.mkdir(path.dirname(file), { recursive: true })
  await fs.writeFile(file, `${JSON.stringify(value, null, 2)}\n`)
}

async function clearDirectory(dir) {
  await fs.rm(dir, { recursive: true, force: true })
  await fs.mkdir(dir, { recursive: true })
}

function assetFileName(asset, locale) {
  const file = asset.fields?.file?.[locale]
  if (!file?.url) return null
  const base = path.basename(file.url.split('?')[0]) || asset.sys.id
  return path.join(asset.sys.id, locale, base)
}

async function downloadAssets(assets) {
  const filesDir = path.join(DATA_DIR, 'assets', 'files')
  await clearDirectory(filesDir)
  const downloaded = []
  for (const asset of assets) {
    for (const locale of Object.keys(asset.fields?.file ?? {})) {
      const file = asset.fields.file[locale]
      if (!file?.url) continue
      const url = file.url.startsWith('//') ? `https:${file.url}` : file.url
      const relative = assetFileName(asset, locale)
      if (!relative) continue
      const target = path.join(filesDir, relative)
      await fs.mkdir(path.dirname(target), { recursive: true })
      const response = await fetch(url)
      if (!response.ok) {
        throw new Error(`Asset download failed ${response.status}: ${url}`)
      }
      const bytes = Buffer.from(await response.arrayBuffer())
      await fs.writeFile(target, bytes)
      downloaded.push({
        assetId: asset.sys.id,
        locale,
        url,
        file: path.relative(DATA_DIR, target),
        contentType: file.contentType,
        size: bytes.length,
      })
    }
  }
  await writeJson(path.join(DATA_DIR, 'assets', 'downloads.json'), downloaded)
  return downloaded
}

async function main() {
  await loadEnv()
  env.spaceId = process.env.CONTENTFUL_SPACE_ID
  env.environment = process.env.CONTENTFUL_ENVIRONMENT || 'master'
  env.token = process.env.CONTENTFUL_MANAGEMENT_TOKEN
  if (!env.spaceId || !env.token) {
    throw new Error('Missing CONTENTFUL_SPACE_ID or CONTENTFUL_MANAGEMENT_TOKEN')
  }

  console.log(`Exporting Contentful space ${env.spaceId} (${env.environment})...`)

  const environmentPath = `/environments/${encodeURIComponent(env.environment)}`
  const [space, locales, contentTypes, entries, assets] = await Promise.all([
    api(''),
    paginate('/locales'),
    paginate(`${environmentPath}/content_types`),
    paginate(`${environmentPath}/entries`),
    paginate(`${environmentPath}/assets`),
  ])

  const editorInterfaces = {}
  for (const contentType of contentTypes) {
    const id = contentType.sys.id
    editorInterfaces[id] = await api(`${environmentPath}/content_types/${id}/editor_interface`)
  }

  // Models -> config/contentful/
  await clearDirectory(path.join(MODEL_DIR, 'content-types'))
  await clearDirectory(path.join(MODEL_DIR, 'editor-interfaces'))
  await writeJson(path.join(MODEL_DIR, 'space.json'), space)
  await writeJson(path.join(MODEL_DIR, 'locales.json'), locales)
  for (const contentType of contentTypes) {
    const id = contentType.sys.id
    await writeJson(path.join(MODEL_DIR, 'content-types', `${id}.json`), contentType)
    await writeJson(path.join(MODEL_DIR, 'editor-interfaces', `${id}.json`), editorInterfaces[id])
  }
  await writeJson(path.join(MODEL_DIR, 'index.json'), {
    exportedAt: new Date().toISOString(),
    spaceId: env.spaceId,
    environment: env.environment,
    contentTypes: contentTypes.map((ct) => ({ id: ct.sys.id, name: ct.name, fields: ct.fields?.length ?? 0 })),
    locales: locales.map((locale) => ({ code: locale.code, name: locale.name, default: Boolean(locale.default) })),
  })

  // Data -> data/.worker/contentful/
  await clearDirectory(path.join(DATA_DIR, 'entries'))
  const entriesByType = {}
  for (const entry of entries) {
    const type = entry.sys.contentType?.sys?.id || '_unknown'
    ;(entriesByType[type] ||= []).push(entry)
  }
  for (const type of Object.keys(entriesByType).sort()) {
    await writeJson(path.join(DATA_DIR, 'entries', `${type}.json`), entriesByType[type])
  }
  await writeJson(path.join(DATA_DIR, 'locales.json'), locales)
  await writeJson(path.join(DATA_DIR, 'assets', 'assets.json'), assets)
  const downloads = await downloadAssets(assets)

  const exportedAt = new Date().toISOString()
  const manifest = {
    exportedAt,
    spaceId: env.spaceId,
    environment: env.environment,
    modelsDir: path.relative(projectRoot, MODEL_DIR),
    dataDir: DATA_DIR,
    counts: {
      contentTypes: contentTypes.length,
      editorInterfaces: Object.keys(editorInterfaces).length,
      locales: locales.length,
      entries: entries.length,
      assets: assets.length,
      assetFiles: downloads.length,
    },
    entriesByType: Object.fromEntries(
      Object.keys(entriesByType)
        .sort()
        .map((type) => [type, entriesByType[type].length]),
    ),
  }
  await writeJson(path.join(DATA_DIR, 'manifest.json'), manifest)
  await writeJson(path.join(DATA_DIR, 'export.json'), {
    exportedAt,
    spaceId: env.spaceId,
    environment: env.environment,
    contentTypes,
    editorInterfaces,
    locales,
    entries,
    assets,
  })

  console.log(JSON.stringify(manifest.counts, null, 2))
  console.log(`Models: ${MODEL_DIR}`)
  console.log(`Data:   ${DATA_DIR}`)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
