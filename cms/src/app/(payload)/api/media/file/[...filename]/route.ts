import { getCloudflareContext } from '@opennextjs/cloudflare'

const IMMUTABLE = 'public, max-age=31536000, immutable'
const MIME: Record<string, string> = {
  webp: 'image/webp',
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  gif: 'image/gif',
  svg: 'image/svg+xml',
  avif: 'image/avif',
  ico: 'image/x-icon',
  pdf: 'application/pdf',
  mp4: 'video/mp4',
  webm: 'video/webm',
}

type Range = { start: number; end: number }
function parseRange(header: string, size: number): Range | 'invalid' | null {
  const match = /^bytes=(\d*)-(\d*)$/.exec(header.trim())
  if (!match) return null
  const [, startText, endText] = match
  if (!startText && !endText) return 'invalid'
  let start: number, end: number
  if (!startText) {
    const length = Number(endText)
    if (!Number.isSafeInteger(length) || length <= 0) return 'invalid'
    start = Math.max(0, size - length)
    end = size - 1
  } else {
    start = Number(startText)
    end = endText ? Number(endText) : size - 1
  }
  if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start < 0 || start >= size)
    return 'invalid'
  if (end < start) return 'invalid'
  return { start, end: Math.min(end, size - 1) }
}
function etagMatches(header: string | null, etag: string) {
  if (!header) return false
  return header.split(',').some((value) => {
    const trimmed = value.trim()
    return trimmed === '*' || trimmed === etag || trimmed.replace(/^W\//, '') === etag.replace(/^W\//, '')
  })
}
function headersFor(object: R2Object, key: string) {
  const headers = new Headers()
  object.writeHttpMetadata(headers)
  if (!headers.has('content-type')) {
    const extension = key.split('.').pop()?.toLowerCase() || ''
    headers.set('content-type', MIME[extension] || 'application/octet-stream')
  }
  if (!headers.has('cache-control')) {
    const filename = key.split('/').pop() || ''
    headers.set('cache-control', /^[a-f0-9]{32}\./.test(filename) ? IMMUTABLE : 'public, max-age=3600')
  }
  headers.set('etag', object.httpEtag)
  headers.set('accept-ranges', 'bytes')
  return headers
}

async function serve(request: Request, params: Promise<{ filename: string[] }>, head: boolean) {
  const parts = (await params).filename
  const key = parts.map((part) => decodeURIComponent(part)).join('/')
  if (!key || key.startsWith('/') || key.split('/').some((part) => !part || part === '.' || part === '..'))
    return new Response('Not Found', { status: 404 })

  const { env } = await getCloudflareContext({ async: true })
  const ifNoneMatch = request.headers.get('if-none-match')
  const rangeHeader = request.headers.get('range')

  if (head || rangeHeader) {
    const object = await env.R2.head(key)
    if (!object) return new Response('Not Found', { status: 404 })
    const headers = headersFor(object, key)
    if (etagMatches(ifNoneMatch, headers.get('etag')!))
      return new Response(null, { status: 304, headers })
    if (rangeHeader) {
      const range = parseRange(rangeHeader, object.size)
      if (range === 'invalid') {
        headers.set('content-range', `bytes */${object.size}`)
        return new Response(null, { status: 416, headers })
      }
      if (range) {
        if (head) {
          headers.set('content-length', String(range.end - range.start + 1))
          headers.set('content-range', `bytes ${range.start}-${range.end}/${object.size}`)
          return new Response(null, { status: 206, headers })
        }
        const partial = await env.R2.get(key, {
          range: { offset: range.start, length: range.end - range.start + 1 },
        })
        if (!partial) return new Response('Not Found', { status: 404 })
        headers.set('content-length', String(range.end - range.start + 1))
        headers.set('content-range', `bytes ${range.start}-${range.end}/${object.size}`)
        return new Response(partial.body, { status: 206, headers })
      }
    }
    if (head) {
      headers.set('content-length', String(object.size))
      return new Response(null, { status: 200, headers })
    }
  }

  const object = await env.R2.get(key)
  if (!object) return new Response('Not Found', { status: 404 })
  const headers = headersFor(object, key)
  if (etagMatches(ifNoneMatch, headers.get('etag')!)) {
    await object.body.cancel().catch(() => {})
    return new Response(null, { status: 304, headers })
  }
  headers.set('content-length', String(object.size))
  return new Response(object.body, { headers })
}

export async function GET(request: Request, context: { params: Promise<{ filename: string[] }> }) {
  return serve(request, context.params, false)
}

export async function HEAD(request: Request, context: { params: Promise<{ filename: string[] }> }) {
  return serve(request, context.params, true)
}
