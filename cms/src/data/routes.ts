import type { Config } from '@/payload-types'
export type Locale = Config['locale']
export const locales: Locale[] = ['zh-CN', 'en-US']
export const other = (lang: Locale): Locale => (lang === 'zh-CN' ? 'en-US' : 'zh-CN')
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
export const pathFor = (lang: Locale, path = '') => `/${lang}${path ? `/${path}` : ''}`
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
