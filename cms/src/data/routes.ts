import type { Config } from '@/payload-types'
export type Locale = Config['locale']
export const defaultLocale: Locale = 'en-US'
export const locales: Locale[] = ['en-US', 'zh-CN']
export const localeNames: Record<Locale, string> = {
  'en-US': 'English',
  'zh-CN': '简体中文',
}
// Public URL codes are language-family codes. Payload keeps its existing locale keys.
export const localeRoutes: Record<Locale, string> = {
  'en-US': 'en',
  'zh-CN': 'zh',
}
export const routeLocales: Record<string, Locale> = {
  en: 'en-US',
  zh: 'zh-CN',
}
export const routeCode = (lang: Locale) => localeRoutes[lang] || lang.split('-')[0].toLowerCase()
export const localeFromRoute = (code: string): Locale | undefined =>
  routeLocales[code.toLowerCase()]
export const routePrefix = (lang: Locale) => (lang === defaultLocale ? '' : `/${routeCode(lang)}`)
export const other = (lang: Locale): Locale => (lang === defaultLocale ? 'zh-CN' : 'en-US')
export const pages: Record<string, string> = {
  '': 'Index',
  pricing: 'Pricing',
  features: 'Features',
  partner: 'Partner',
  apps: 'AppCenter',
  resources: 'ResourceCenter',
  ticket: 'Ticket',
  invoice: 'Invoice',
  solutions: 'Solution',
  'about-us': 'AboutUs',
  careers: 'Careers',
  'contact-us': 'ContactUs',
  services: 'Services',
  'become-partner': 'Becomepartner',
  'partner-list': 'PartnerList',
  download: 'Download',
  demand: 'Demand',
  demo: 'demo',
  trialrequest: 'TrialRequest',
}
export const typePath = (type: string) => (type === 'solution' ? 'solutions' : type)
export function pathFor(lang: Locale, path = '') {
  const prefix = routePrefix(lang)
  const clean = path.replace(/^\/+/, '')
  if (!clean) return prefix || '/'
  return prefix ? `${prefix}/${clean}` : `/${clean}`
}
export function safeURL(raw?: string | null) {
  const url = raw?.trim() || ''
  if (/[\\\u0000-\u001f]/.test(url)) return ''
  if (/^https?:\/\//i.test(url)) return url.replace(/^http:/i, 'https:')
  return /^(?:\/(?!\/)|#|mailto:|tel:)/i.test(url) ? url : ''
}
export function localLink(lang: Locale, raw?: string | null) {
  const url = safeURL(raw)
  if (!url.startsWith('/')) return url
  const path = url
    .slice(1)
    .replace(/^(?:en-US|zh-CN|en|zh)\/?(?=\/|$)/, '')
    .replace(/^\//, '')
    .replace(/\/$/, '')
  return pathFor(
    lang,
    path.replace(/^app-center(?=\/|$)/, 'apps').replace(/^solution(?=\/|$)/, 'solutions'),
  )
}
