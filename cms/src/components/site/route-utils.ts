import { notFound, permanentRedirect } from 'next/navigation'
import type { Metadata } from 'next'
import {
  defaultLocale,
  localeFromRoute,
  other,
  pathFor,
  routeCode,
  type Locale,
} from '@/data/routes'

export function resolveLocale(code: string, rest: string[] = []): Locale {
  const mapped = localeFromRoute(code)
  if (mapped) return mapped
  const normalized = code.toLowerCase()
  if (normalized === 'zh-cn') permanentRedirect(pathFor('zh-CN', rest.join('/')))
  if (normalized === 'en-us') permanentRedirect(pathFor('en-US', rest.join('/')))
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
              [routeCode(lang)]: canonical,
              [routeCode(other(lang))]: pathFor(other(lang), alternate) + query,
              'x-default': pathFor(defaultLocale, alternate) + query,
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
