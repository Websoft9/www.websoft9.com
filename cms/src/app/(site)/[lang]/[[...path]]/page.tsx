import { notFound, permanentRedirect } from 'next/navigation'
import type { Metadata } from 'next'
import { other, pathFor, locales, type Locale, typePath, pages } from '@/data/routes'
import {
  sitePage,
  productList,
  productDetail,
  resourceList,
  resourceDetail,
  downloads,
  services,
  relatedForPage,
  relatedForProduct,
  relatedForResource,
  relatedForService,
  type Related,
} from '@/data/site'
import { ui } from '@/data/ui'
import { Shell, views } from '../Site'

type Props = {
  params: Promise<{ lang: string; path?: string[] }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}
async function resolve(props: Props) {
  const { lang: code, path: parts = [] } = await props.params
  const lang = code as Locale
  if (!locales.includes(lang)) {
    if (
      /^(apps|services|resources|solutions?|blog|news|case|demand|video|app-center|pricing|features|contact-us|partner|download)$/.test(
        code,
      )
    )
      permanentRedirect(pathFor('zh-CN', [code, ...parts].map(encodeURIComponent).join('/')))
    notFound()
  }
  const [area = '', key, sub] = parts
  const input = await props.searchParams
  const param = (k: string) => (typeof input[k] === 'string' ? input[k].trim().slice(0, 140) : '')
  const q = param('q'),
    num = Number(param('page') || 1)
  if (!Number.isSafeInteger(num) || num < 1 || parts.length > 3) notFound()
  const path = parts.map(encodeURIComponent).join('/')
  const redirect = (target: string): never => permanentRedirect(pathFor(lang, target))
  if (area === 'app-center') redirect('apps')
  if (area === 'solution') redirect(key ? `solutions/${encodeURIComponent(key)}` : 'solutions')
  if (area === 'apps' && key === 'page' && /^\d+$/.test(sub)) redirect(`apps?page=${sub}`)
  if (area === 'apps' && key && !sub && !['category', 'tag'].includes(key)) {
    const detail = await productDetail(lang, key)
    if (detail) {
      if (detail.path !== path) redirect(detail.path)
      return {
        kind: 'product' as const,
        lang,
        path,
        alternate: detail.alternate,
        title: detail.product.seoTitle || detail.product.title,
        description: detail.product.seoDescription || detail.product.summary,
        detail,
      }
    }
    if ((await productList(lang, key.trim(), '', ''))?.current)
      redirect(`apps/category/${encodeURIComponent(key.trim())}`)
    notFound()
  }
  if (area === 'services' && sub) redirect(`services/${encodeURIComponent(sub)}`)
  if ((area === 'services' || area === 'demand') && key && !sub) {
    const list = await services(lang)
    const service = list.find((s) => s.key === key)
    if (!service) {
      const old = [...list, ...(await services(other(lang)))].find((s) => s.title === key)
      if (old) redirect(`${area}/${old.key}`)
      notFound()
    }
    return {
      kind: 'service' as const,
      lang,
      path,
      alternate: path,
      title: service.seoTitle || service.title,
      description: service.seoDescription || service.summary,
      service,
      request: area === 'demand',
    }
  }
  if (key && area !== 'apps') {
    if (sub || !(await resourceList(lang, area, ''))) notFound()
    if (/^\d+$/.test(key)) redirect(`${area}?page=${key}`)
    const detail = await resourceDetail(lang, key)
    if (!detail) notFound()
    if (detail.path !== path) redirect(detail.path)
    return {
      kind: 'resource' as const,
      lang,
      path,
      alternate: detail.alternate,
      title: detail.resource.seoTitle || detail.resource.title,
      description: detail.resource.seoDescription || detail.resource.description,
      detail,
    }
  }
  const page = await sitePage(lang, area)
  const base = {
    lang,
    path,
    alternate: path,
    page,
    q,
    num,
    description: page?.seoDescription || page?.description || page?.blocks[0]?.subtitle,
  }
  if (area === 'apps') {
    if (key && (!sub || !['category', 'tag'].includes(key))) notFound()
    const category = key === 'category' ? sub : param('category'),
      tag = key === 'tag' ? sub : param('tag')
    const apps = await productList(lang, category, tag, q)
    if (!apps) notFound()
    return {
      ...base,
      kind: 'apps' as const,
      apps,
      category,
      tag,
      title: apps.current?.title || apps.topic?.title || ui[lang].apps,
    }
  }
  if (!Object.hasOwn(pages, area) || area === 'solutions' || area === 'resources') {
    const resources = await resourceList(lang, area, q)
    if (!resources) notFound()
    return {
      ...base,
      kind: 'resources' as const,
      resources,
      title: resources.current?.title || ui[lang].resources,
    }
  }
  if (!page) notFound()
  return { ...base, kind: 'page' as const, title: page.seoTitle || page.title }
}

function query(params: Record<string, string | number>) {
  const sp = new URLSearchParams()
  for (const [name, value] of Object.entries(params)) if (value) sp.set(name, String(value))
  return sp.size ? `?${sp}` : ''
}
type Route = Awaited<ReturnType<typeof resolve>>
function filters(r: Route) {
  return 'q' in r
    ? {
        q: r.q,
        page: r.num > 1 ? r.num : 0,
        category: r.kind === 'apps' && !r.path.startsWith('apps/category/') ? r.category : '',
        tag: r.kind === 'apps' && !r.path.startsWith('apps/tag/') ? r.tag : '',
      }
    : {}
}
export async function generateMetadata(props: Props): Promise<Metadata> {
  const route = await resolve(props),
    { lang, path, alternate, title, description } = route
  const origin = process.env.SITE_URL
  const canonical = pathFor(lang, path) + query(filters(route))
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
              [other(lang)]: pathFor(other(lang), alternate) + query(filters(route)),
            },
          },
        }
      : {}),
    ...('q' in route && route.q ? { robots: { index: false, follow: true } } : {}),
  }
}

export default async function Website(props: Props) {
  const r = await resolve(props),
    { lang, path } = r,
    t = ui[lang]
  let ref: Related
  if (r.kind === 'product') ref = await relatedForProduct(lang, r.detail.product)
  else if (r.kind === 'resource') ref = await relatedForResource(lang, r.detail.resource)
  else if (r.kind === 'service') {
    ref = r.request
      ? await relatedForPage(lang, await sitePage(lang, 'demand'))
      : await relatedForService(lang, r.service)
  } else
    ref = await relatedForPage(lang, 'page' in r ? r.page : undefined, {
      allServices: r.kind === 'page' && r.path === 'services',
      allOrganizations: r.kind === 'page' && r.path === 'partner-list',
    })
  const v = await views(lang, ref)
  const href = (value: string) => pathFor(lang, value)
  let main: React.ReactNode, heading: React.ReactNode
  if (r.kind === 'product') main = v.detail(r.detail.product)
  else if (r.kind === 'resource') main = v.resource(r.detail.resource)
  else if (r.kind === 'service')
    main = r.request ? (
      <>
        <h1>
          {t.request} · {r.service.title}
        </h1>
        {(await sitePage(lang, 'demand'))?.blocks.slice(1).map((b) => (
          <div key={b.id}>{v.section(b)}</div>
        ))}
      </>
    ) : (
      v.serviceDetail(r.service)
    )
  else {
    const [hero, ...rest] = r.page?.blocks ?? []
    if (hero) heading = v.hero(hero, path === '')
    const sections = rest.map((b) => <div key={b.id}>{v.section(b)}</div>)
    if (r.kind === 'page')
      main = (
        <>
          {hero?.items?.length ? v.section(hero, 0, true) : null}
          {path === 'download' && (
            <div className="grid">{(await downloads(lang)).map(v.article)}</div>
          )}
          {path === 'services' && (
            <div className="grid">{[...v.ref.services.values()].map(v.service)}</div>
          )}
          {path === 'partner-list' && (
            <div className="partners">{[...v.ref.organizations.keys()].map(v.organization)}</div>
          )}
          {sections}
        </>
      )
    else {
      const apps = r.kind === 'apps',
        count = apps ? r.apps.filtered.length : r.resources.filtered.length
      const limit = apps ? 24 : 12,
        total = Math.max(1, Math.ceil(count / limit)),
        start = (r.num - 1) * limit
      if (r.num > total) notFound()
      const link = (page: number) => href(path) + query({ ...filters(r), page })
      main = (
        <>
          {!heading && <h1>{r.title}</h1>}
          {!apps && (
            <div className="chips">
              <a href={href('resources')} aria-current={path === 'resources'}>
                {t.all}
              </a>
              {[...r.resources.kinds.values()].map((k) => (
                <a
                  key={k.id}
                  aria-current={r.resources.current?.id === k.id}
                  href={href(typePath(k.key))}
                >
                  {k.title}
                </a>
              ))}
            </div>
          )}
          <form className="filters" action={href(apps ? 'apps' : path)} method="get">
            <input
              aria-label={t.search}
              type="search"
              name="q"
              defaultValue={r.q}
              placeholder={apps ? t.placeholder : t.find}
            />
            {apps && (
              <>
                <select name="category" aria-label={t.category} defaultValue={r.category}>
                  <option value="">
                    {t.category} · {t.all}
                  </option>
                  {r.apps.cats.map((c) => (
                    <option key={c.id} value={c.key}>
                      {c.title}
                    </option>
                  ))}
                </select>
                <select name="tag" aria-label={t.tag} defaultValue={r.tag}>
                  <option value="">
                    {t.tag} · {t.all}
                  </option>
                  {r.apps.topics.map((c) => (
                    <option key={c.id} value={c.key}>
                      {c.title}
                    </option>
                  ))}
                </select>
              </>
            )}
            <button className="button">{t.search}</button>
            <a href={href(apps ? 'apps' : 'resources')}>{t.clear}</a>
          </form>
          <p className="result">
            {r.title} · {count} {t.results}
          </p>
          <div className="grid">
            {apps
              ? r.apps.filtered.slice(start, start + limit).map(v.product)
              : r.resources.filtered.slice(start, start + limit).map(v.article)}
          </div>
          {!count && <p>{t.empty}</p>}
          {total > 1 && (
            <nav className="pager">
              {r.num > 1 && <a href={link(r.num - 1)}>← {t.prev}</a>}
              <strong>
                {r.num} / {total}
              </strong>
              {r.num < total && <a href={link(r.num + 1)}>{t.next} →</a>}
            </nav>
          )}
          {sections}
        </>
      )
    }
  }
  return (
    <Shell lang={lang} alternate={pathFor(other(lang), r.alternate) + query(filters(r))}>
      {heading}
      <div className="wrap content">{main}</div>
    </Shell>
  )
}
