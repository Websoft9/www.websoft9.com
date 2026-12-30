import { ResourcesListing } from '@/components/site/ResourcesListing'
import { SiteShell } from '@/components/site/SiteShell'
import { pageMetadata, pageNumber, paramValue, queryString, resolveLocale } from '@/components/site/route-utils'
import { other, pathFor } from '@/data/routes'
import { siteCopy } from '@/data/site-copy'

type Props = {
  params: Promise<{ lang: string }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

async function resolve(props: Props) {
  const [{ lang: code }, input] = await Promise.all([props.params, props.searchParams])
  const lang = resolveLocale(code)
  return { lang, q: paramValue(input.q), page: pageNumber(input.page) }
}

export async function generateMetadata(props: Props) {
  const { lang, q, page } = await resolve(props)
  const copy = siteCopy[lang].pages.resources
  return pageMetadata({
    lang,
    path: 'resources',
    title: q ? `${copy.title} · ${q}` : copy.title,
    description: copy.description,
    query: queryString({ q, page: page > 1 ? page : 0 }),
    noindex: Boolean(q),
  })
}

export default async function ResourcesPage(props: Props) {
  const { lang, q, page } = await resolve(props)
  const copy = siteCopy[lang].pages.resources
  return (
    <SiteShell lang={lang} alternate={pathFor(other(lang), 'resources')}>
      <ResourcesListing
        lang={lang}
        path="resources"
        type="resources"
        q={q}
        page={page}
        kicker={copy.kicker}
        title={copy.title}
        description={copy.description}
      />
    </SiteShell>
  )
}
