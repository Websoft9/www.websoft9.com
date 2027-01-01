import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const nonDefaultLocales = new Set(['zh'])
const legacyPrefixes: [string, string][] = [
  ['/zh-CN', '/zh'],
  ['/zh-cn', '/zh'],
  ['/en-US', ''],
  ['/en-us', ''],
  ['/en', ''],
]
const chineseSpeakingCountries = new Set(['CN', 'HK', 'MO', 'TW'])

function countryOf(request: NextRequest) {
  const cf = (request as NextRequest & { cf?: { country?: string } }).cf
  return (cf?.country || request.headers.get('cf-ipcountry') || '').toUpperCase()
}

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl

  for (const [legacy, target] of legacyPrefixes) {
    if (pathname === legacy || pathname.startsWith(`${legacy}/`)) {
      const rest = pathname.slice(legacy.length)
      const destination = `${target}${rest}` || '/'
      return NextResponse.redirect(new URL(`${destination}${search}`, request.url), 308)
    }
  }

  if (pathname === '/' && chineseSpeakingCountries.has(countryOf(request))) {
    return NextResponse.redirect(new URL(`/zh${search}`, request.url), 307)
  }

  const first = pathname.split('/')[1]
  if (nonDefaultLocales.has(first)) return NextResponse.next()

  const url = request.nextUrl.clone()
  url.pathname = pathname === '/' ? '/en' : `/en${pathname}`
  return NextResponse.rewrite(url)
}

export const config = {
  matcher: ['/((?!api|admin|_next|cdn-cgi|demo-a|demo-b|.*\\..*).*)'],
}
