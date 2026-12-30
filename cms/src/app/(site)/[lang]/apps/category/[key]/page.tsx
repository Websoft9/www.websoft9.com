import { notFound } from 'next/navigation'
import { AppsListing } from '@/components/site/AppsListing'
import { SiteShell } from '@/components/site/SiteShell'
import { pageMetadata, pageNumber, paramValue, queryString, resolveLocale } from '@/components/site/route-utils'
import { other, pathFor } from '@/data/routes'
import { productList } from '@/data/site'
import { siteCopy } from '@/data/site-copy'
import { ui } from '@/data/ui'

type Props = {
  params: Promise<{ lang: string; key: string }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

async function resolve(props: Props) {
  const [{ lang: code, key }, input] = await Promise.all([props.params, props.searchParams])
  const lang = resolveLocale(code, ['apps', 'category', key])
  const q = paramValue(input.q)
  const page = pageNumber(input.page)
  const data = await productList(lang, key, '', q)
  if (!data?.current) notFound()
  return { lang, key, q, page, title: data.current.title }
}

export async function generateMetadata(props: Props) {
  const { lang, key, q, page, title } = await resolve(props)
  const copy = siteCopy[lang].pages.apps
  return pageMetadata({
    lang,
    path: `apps/category/${encodeURIComponent(key)}`,
    title: q ? `${title} · ${q}` : `${title} · ${copy.title}`,
    description: copy.description,
    query: queryString({ q, page: page > 1 ? page : 0 }),
    noindex: Boolean(q),
  })
}

export default async function AppCategoryPage(props: Props) {
  const { lang, key, q, page, title } = await resolve(props)
  const copy = siteCopy[lang].pages.apps
  const path = `apps/category/${encodeURIComponent(key)}`
  return (
    <SiteShell lang={lang} alternate={pathFor(other(lang), path)}>
      <AppsListing
        lang={lang}
        path={path}
        category={key}
        q={q}
        page={page}
        kicker={ui[lang].category}
        title={title}
        description={copy.description}
        showFilters={false}
      />
    </SiteShell>
  )
}
