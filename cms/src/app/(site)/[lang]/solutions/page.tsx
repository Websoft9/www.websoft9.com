import { notFound } from 'next/navigation'
import { ResourcesListing } from '@/components/site/ResourcesListing'
import { SiteShell } from '@/components/site/SiteShell'
import { pageMetadata, pageNumber, paramValue, queryString, resolveLocale } from '@/components/site/route-utils'
import { other, pathFor } from '@/data/routes'
import { resourceList } from '@/data/site'
import { siteCopy } from '@/data/site-copy'

type Props = {
  params: Promise<{ lang: string }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

async function resolve(props: Props) {
  const [{ lang: code }, input] = await Promise.all([props.params, props.searchParams])
  const lang = resolveLocale(code)
  const q = paramValue(input.q)
  const page = pageNumber(input.page)
  const data = await resourceList(lang, 'solutions', q)
  if (!data?.current) notFound()
  return { lang, q, page, title: data.current.title }
}

export async function generateMetadata(props: Props) {
  const { lang, q, page, title } = await resolve(props)
  const copy = siteCopy[lang].pages.resources
  return pageMetadata({
    lang,
    path: 'solutions',
    title: q ? `${title} · ${q}` : title,
    description: copy.description,
    query: queryString({ q, page: page > 1 ? page : 0 }),
    noindex: Boolean(q),
  })
}

export default async function SolutionsPage(props: Props) {
  const { lang, q, page, title } = await resolve(props)
  const copy = siteCopy[lang].pages.resources
  return (
    <SiteShell lang={lang} alternate={pathFor(other(lang), 'solutions')}>
      <ResourcesListing
        lang={lang}
        path="solutions"
        type="solutions"
        q={q}
        page={page}
        kicker={copy.kicker}
        title={title}
        description={copy.description}
      />
    </SiteShell>
  )
}
