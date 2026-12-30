import { AppsListing } from '@/components/site/AppsListing'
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
  return {
    lang,
    q: paramValue(input.q),
    page: pageNumber(input.page),
    category: paramValue(input.category),
    tag: paramValue(input.tag),
  }
}

export async function generateMetadata(props: Props) {
  const { lang, q, page } = await resolve(props)
  const copy = siteCopy[lang].pages.apps
  return pageMetadata({
    lang,
    path: 'apps',
    title: q ? `${copy.title} · ${q}` : copy.title,
    description: copy.description,
    query: queryString({ q, page: page > 1 ? page : 0 }),
    noindex: Boolean(q),
  })
}

export default async function AppsPage(props: Props) {
  const { lang, q, page, category, tag } = await resolve(props)
  const copy = siteCopy[lang].pages.apps
  return (
    <SiteShell lang={lang} alternate={pathFor(other(lang), 'apps')}>
      <AppsListing
        lang={lang}
        path="apps"
        category={category}
        tag={tag}
        q={q}
        page={page}
        kicker={copy.kicker}
        title={copy.title}
        description={copy.description}
      />
    </SiteShell>
  )
}
