import { notFound, permanentRedirect } from 'next/navigation'
import { resolveLocale } from '@/components/site/route-utils'
import { pathFor } from '@/data/routes'

type Props = { params: Promise<{ lang: string; path: string[] }> }

// Compatibility fallback for historical URL shapes. Public pages are owned by
// explicit route files; this route never renders legacy page/section content.
export default async function LegacyRedirects(props: Props) {
  const { lang: code, path: parts } = await props.params
  const lang = resolveLocale(code, parts)
  const [area, key, sub] = parts
  if (area === 'app-center') permanentRedirect(pathFor(lang, 'apps'))
  if (area === 'solution')
    permanentRedirect(
      pathFor(lang, key ? `solutions/${encodeURIComponent(key)}` : 'solutions'),
    )
  if (area === 'apps' && key === 'page' && sub && /^\d+$/.test(sub))
    permanentRedirect(pathFor(lang, `apps?page=${sub}`))
  if (area === 'services' && sub)
    permanentRedirect(pathFor(lang, `services/${encodeURIComponent(sub)}`))
  if (area && key && !sub && /^\d+$/.test(key))
    permanentRedirect(pathFor(lang, `${encodeURIComponent(area)}?page=${key}`))
  notFound()
}
