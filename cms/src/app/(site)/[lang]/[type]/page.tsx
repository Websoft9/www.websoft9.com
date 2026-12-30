import { notFound, permanentRedirect } from 'next/navigation'
import { ResourcesListing } from '@/components/site/ResourcesListing'
import { SiteShell } from '@/components/site/SiteShell'
import { pageMetadata, pageNumber, paramValue, queryString, resolveLocale } from '@/components/site/route-utils'
import { other, pathFor, typePath } from '@/data/routes'
import { resourceList } from '@/data/site'
import { siteCopy } from '@/data/site-copy'

type Props = {
  params: Promise<{ lang: string; type: string }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

async function resolve(props: Props) {
  const [{ lang: code, type }, input] = await Promise.all([props.params, props.searchParams])
  const lang = resolveLocale(code, [type])
  if (type === 'app-center') permanentRedirect(pathFor(lang, 'apps'))
  if (type === 'solution') permanentRedirect(pathFor(lang, 'solutions'))
  const q = paramValue(input.q)
  const page = pageNumber(input.page)
  const data = await resourceList(lang, type, q)
  if (!data) notFound()
  const canonicalType = data.current ? typePath(data.current.key) : type
  if (canonicalType !== type)
    permanentRedirect(pathFor(lang, `${encodeURIComponent(canonicalType)}${queryString({ q })}`))
  return { lang, type, q, page, title: data.current?.title, description: siteCopy[lang].pages.resources.description }
}

export async function generateMetadata(props: Props) {
  const { lang, type, q, page, title, description } = await resolve(props)
  return pageMetadata({
    lang,
    path: encodeURIComponent(type),
    title: q ? `${title} · ${q}` : title || 'Resources',
    description,
    query: queryString({ q, page: page > 1 ? page : 0 }),
    noindex: Boolean(q),
  })
}

export default async function ResourceTypePage(props: Props) {
  const { lang, type, q, page, title, description } = await resolve(props)
  const copy = siteCopy[lang].pages.resources
  return (
    <SiteShell lang={lang} alternate={pathFor(other(lang), encodeURIComponent(type))}>
      <ResourcesListing
        lang={lang}
        path={encodeURIComponent(type)}
        type={type}
        q={q}
        page={page}
        kicker={copy.kicker}
        title={title}
        description={description}
      />
    </SiteShell>
  )
}
