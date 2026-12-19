import { locales } from './data/routes'

const ttl = 60
const statusHeader = 'X-HTML-Cache'
const nextVariants = [
  'rsc',
  'next-url',
  'next-router-state-tree',
  'next-router-prefetch',
  'next-router-segment-prefetch',
]
const bypassHeaders = [
  ...nextVariants,
  'cookie',
  'authorization',
  'range',
  'purpose',
  'sec-purpose',
  'x-deployment-id',
  'if-match',
  'if-none-match',
  'if-modified-since',
  'if-unmodified-since',
]
const colorScheme = 'sec-ch-prefers-color-scheme'
const supportedVary = new Set([...nextVariants, colorScheme, 'accept-encoding'])

function isDocumentRequest(request: Request, url: URL) {
  const { headers } = request
  const acceptsHtml = headers.get('accept')?.split(',').some((type) => isHtml(type))
  return (
    request.method === 'GET' &&
    !url.search &&
    !url.pathname.endsWith('.rsc') &&
    !url.pathname.includes('.segments/') &&
    acceptsHtml &&
    !bypassHeaders.some((name) => headers.has(name)) &&
    ![...headers.keys()].some((name) => /^(?:x-nextjs-|x-middleware-|x-opennext-)/.test(name)) &&
    (!headers.has('x-forwarded-host') || headers.get('x-forwarded-host') === url.host)
  )
}

function isHtml(type: string | null) {
  return type?.split(';')[0].trim().toLowerCase() === 'text/html'
}

function isCacheable(response: Response) {
  return (
    response.status === 200 &&
    response.body &&
    isHtml(response.headers.get('content-type')) &&
    !response.headers.has('set-cookie') &&
    !response.headers.has('content-range') &&
    (response.headers.get('vary') ?? '').split(',').every((field) => {
      const name = field.trim().toLowerCase()
      return !name || supportedVary.has(name)
    })
  )
}

export async function servePublicHtml(
  request: Request,
  version: string,
  ctx: Pick<ExecutionContext, 'waitUntil'>,
  render: () => Promise<Response>,
) {
  const url = new URL(request.url)
  if (!locales.some((locale) => url.pathname === `/${locale}` || url.pathname.startsWith(`/${locale}/`)))
    return render()

  if (!isDocumentRequest(request, url)) {
    const rendered = await render()
    const response = new Response(rendered.body, rendered)
    response.headers.set(statusHeader, 'BYPASS')
    return response
  }

  const scheme = request.headers.get(colorScheme)
  url.searchParams.set('__html_version', version)
  url.searchParams.set('__html_scheme', scheme === 'dark' || scheme === 'light' ? scheme : '')
  const key = new Request(url)
  const edgeCache = (caches as CacheStorage & { default: Cache }).default
  let cached: Response | undefined
  try {
    cached = await edgeCache.match(key)
  } catch (error) {
    console.warn('HTML cache read failed', error)
  }
  if (cached) {
    const response = new Response(cached.body, cached)
    response.headers.set(statusHeader, 'HIT')
    response.headers.set('Cache-Control', 'private, no-store')
    return response
  }

  const rendered = await render()
  const response = new Response(rendered.body, rendered)
  if (!isCacheable(response)) {
    response.headers.set(statusHeader, 'BYPASS')
    return response
  }

  // Next marks dynamic HTML no-store. Only the explicitly public edge copy gets a TTL.
  const stored = response.clone()
  stored.headers.set('Cache-Control', `public, max-age=${ttl}, s-maxage=${ttl}`)
  ctx.waitUntil(edgeCache.put(key, stored).catch((error) => console.warn('HTML cache write failed', error)))
  response.headers.set(statusHeader, 'MISS')
  response.headers.set('Cache-Control', 'private, no-store')
  return response
}
