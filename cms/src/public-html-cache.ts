const statusHeader = 'X-HTML-Cache'
const defaultTtl = 300
const maxTtl = 60 * 60 * 24
const defaultExcludes = ['/admin', '/api', '/_next', '/cdn-cgi']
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
const redirectStatuses = new Set([301, 302, 307, 308])

export type HtmlCacheConfig = {
  version: string
  ttl: number
  exclude: string[]
}

export function createHtmlCacheConfig(
  env: { PUBLIC_HTML_CACHE_TTL?: string; PUBLIC_HTML_CACHE_EXCLUDE?: string },
  version: string,
): HtmlCacheConfig {
  const rawTtl = env.PUBLIC_HTML_CACHE_TTL?.trim()
  const parsedTtl = rawTtl ? Number(rawTtl) : defaultTtl
  const ttl =
    Number.isFinite(parsedTtl) && parsedTtl >= 0
      ? Math.min(Math.trunc(parsedTtl), maxTtl)
      : defaultTtl
  const exclude = [
    ...new Set(
      [...defaultExcludes, ...(env.PUBLIC_HTML_CACHE_EXCLUDE ?? '').split(',')]
        .map((path) => path.trim())
        .filter(Boolean)
        .map((path) => (path.length > 1 ? path.replace(/\/+$/, '') : path)),
    ),
  ]
  return { version, ttl, exclude }
}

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

function isExcluded(pathname: string, excludes: string[]) {
  return excludes.some((prefix) => {
    const clean = prefix.length > 1 ? prefix.replace(/\/+$/, '') : prefix
    return clean === '/' || pathname === clean || pathname.startsWith(`${clean}/`)
  })
}

function isCacheable(response: Response) {
  const isHtmlPage =
    response.status === 200 && isHtml(response.headers.get('content-type'))
  const isRedirect =
    redirectStatuses.has(response.status) && response.headers.has('location')
  return (
    response.body &&
    (isHtmlPage || isRedirect) &&
    !response.headers.has('set-cookie') &&
    !response.headers.has('content-range') &&
    (response.headers.get('vary') ?? '').split(',').every((field) => {
      const name = field.trim().toLowerCase()
      return !name || supportedVary.has(name)
    })
  )
}

async function bypass(render: () => Promise<Response>) {
  const rendered = await render()
  const response = new Response(rendered.body, rendered)
  response.headers.set(statusHeader, 'BYPASS')
  return response
}

export async function servePublicHtml(
  request: Request,
  config: HtmlCacheConfig,
  ctx: Pick<ExecutionContext, 'waitUntil'>,
  render: () => Promise<Response>,
) {
  const url = new URL(request.url)
  if (isExcluded(url.pathname, config.exclude)) return render()

  if (!isDocumentRequest(request, url) || config.ttl <= 0) return bypass(render)

  const scheme = request.headers.get(colorScheme)
  url.searchParams.set('__html_version', config.version)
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
  stored.headers.set('Cache-Control', `public, max-age=${config.ttl}, s-maxage=${config.ttl}`)
  ctx.waitUntil(
    edgeCache.put(key, stored).catch((error) => console.warn('HTML cache write failed', error)),
  )
  response.headers.set(statusHeader, 'MISS')
  response.headers.set('Cache-Control', 'private, no-store')
  return response
}
