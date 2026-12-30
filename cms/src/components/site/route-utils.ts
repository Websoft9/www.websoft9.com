import { notFound, permanentRedirect } from 'next/navigation'
import type { Metadata } from 'next'
import { locales, other, pathFor, type Locale } from '@/data/routes'

export const legacyPrefix =
  /^(?:apps|services|resources|solutions?|blog|news|case|demand|video|app-center|pricing|features|contact-us|about-us|careers|partner-list|partner|become-partner|download|demo|ticket|invoice|trialrequest)$/

export function resolveLocale(code: string, rest: string[] = []): Locale {
  if (locales.includes(code as Locale)) return code as Locale
  if (legacyPrefix.test(code))
    permanentRedirect(pathFor('zh-CN', [code, ...rest].map(encodeURIComponent).join('/')))
  notFound()
}

export function queryString(params: Record<string, string | number | undefined | null>) {
  const search = new URLSearchParams()
  for (const [name, value] of Object.entries(params))
    if (value !== undefined && value !== null && value !== '') search.set(name, String(value))
  const text = search.toString()
  return text ? `?${text}` : ''
}

export function pageMetadata({
  lang,
  path,
  alternate = path,
  title,
  description,
  query = '',
  noindex = false,
}: {
  lang: Locale
  path: string
  alternate?: string
  title: string
  description?: string | null
  query?: string
  noindex?: boolean
}): Metadata {
  const origin = process.env.SITE_URL
  const canonical = pathFor(lang, path) + query
  return {
    title: `${title} | Websoft9`,
    description: description?.slice(0, 165),
    ...(origin
      ? {
          metadataBase: new URL(origin),
          alternates: {
            canonical,
            languages: {
              [lang]: canonical,
              [other(lang)]: pathFor(other(lang), alternate) + query,
            },
          },
        }
      : {}),
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  }
}

export function paramValue(value: unknown) {
  return typeof value === 'string' ? value.trim().slice(0, 140) : ''
}

export function pageNumber(value: unknown) {
  const parsed = Number(paramValue(value) || 1)
  if (!Number.isSafeInteger(parsed) || parsed < 1) notFound()
  return parsed
}
