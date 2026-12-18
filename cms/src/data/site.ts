import { cache } from 'react'
import { unstable_cache } from 'next/cache'
import { getPayload, type Where } from 'payload'
import config from '@payload-config'
import type { Config, Product, Resource, Menu, Section } from '@/payload-types'
import { type Locale, pages, typePath, other, localLink } from './routes'

type Table = Exclude<keyof Config['collections'], 'users' | 'content-reviews'>
type Row<T extends Table> = Config['collections'][T]
const cms = cache(() => getPayload({ config }))
async function query<T extends Table>(
  collection: T,
  locale: Locale,
  where: Where = {},
  depth = 0,
  limit = 100,
  sort = 'id',
  fields?: string[],
) {
  const result: Row<T>[] = []
  const api = await cms()
  let page = 1
  do {
    const find = api.find.bind(api) as unknown as (
      input: Record<string, unknown>,
    ) => Promise<{ docs: Row<T>[]; nextPage?: number }>
    const set = await find({
      collection,
      locale,
      overrideAccess: false,
      depth,
      where,
      sort,
      limit,
      page,
      ...(fields ? { select: Object.fromEntries(fields.map((f) => [f, true])) } : {}),
    })
    result.push(...(set.docs as Row<T>[]))
    if (limit === 1) break
    page = set.nextPage ?? 0
  } while (page)
  return result
}
// Cache only public reads. Collection, locale, filters and projection participate in the key.
const read = unstable_cache(query, ['site-public-v1'], { revalidate: 120 }) as typeof query
export const byKey = cache(
  async <T extends Table>(table: T, lang: Locale, key: string, depth = 0) =>
    (await read(table, lang, { key: { equals: key } }, depth, 1))[0],
)
export const idOf = (v: number | { id: number }) => (typeof v === 'number' ? v : v?.id)
export const obj = <T extends object>(v: T | number | null | undefined) =>
  typeof v === 'object' && v ? v : undefined
const index = <T extends { id: number }>(docs: T[]) => new Map(docs.map((d) => [d.id, d]))
const assets = cache(async (lang: Locale) =>
  index(await read('assets', lang, {}, 0, 150, 'id', ['title', 'file', 'url', 'alt'])),
)
export const images = cache(async (lang: Locale) => {
  const [files, logos] = await Promise.all([
    read('media', lang, {}, 0, 200, 'id', ['sourceUrl', 'filename']),
    assets(lang),
  ])
  const url = (file: Row<'media'>) => `/api/media/file/${encodeURIComponent(file.filename!)}`
  const byId = index(files)
  const byUrl = new Map(files.filter((f) => f.sourceUrl).map((f) => [f.sourceUrl, url(f)]))
  return {
    src: (raw?: string | null) => (raw ? (byUrl.get(raw) ?? raw) : ''),
    logo: (id?: number) => {
      const asset = logos.get(id!)
      const file = byId.get(idOf(asset?.file))
      return file ? url(file) : asset?.url || ''
    },
  }
})
const types = cache(async (lang: Locale) => index(await read('resource-types', lang)))
const summaries = cache(async (lang: Locale) =>
  read('products', lang, {}, 0, 75, '-hot', [
    'key',
    'title',
    'routeSlug',
    'summary',
    'trademark',
    'catalogs',
    'topics',
    'featured',
    'logoAsset',
    'keywords',
  ]),
)
const articles = cache(async (lang: Locale) =>
  read('resources', lang, {}, 0, 50, '-publishedAt', [
    'slug',
    'routeSlug',
    'title',
    'subTitle',
    'description',
    'imageUrl',
    'downloadUrl',
    'publishedAt',
    'resourceType',
    'products',
    'topics',
  ]),
)
// D1 filters localized columns before Payload applies fallback. Filter the resolved records.
export const downloads = cache(async (lang: Locale) =>
  (await articles(lang)).filter((article) => article.downloadUrl),
)
export const catalogs = cache(async (lang: Locale) => {
  const rows = await read('catalogs', lang, {}, 0, 100, 'position')
  const root = rows.find((c) => c.key === 'product')
  const included = new Set([root?.id])
  for (let size = 0; size !== included.size;) {
    size = included.size
    for (const row of rows)
      if (row.parents?.some((p) => included.has(idOf(p)))) included.add(row.id)
  }
  return rows.filter((c) => included.has(c.id) && c.id !== root?.id)
})
const tags = cache((lang: Locale) => read('tags', lang))
export const services = cache((lang: Locale) => read('services', lang, {}, 0, 50, 'key'))
export const partners = cache((lang: Locale) => read('organizations', lang, {}, 0, 50, 'key'))
export const sections = cache(async (lang: Locale) => index(await read('sections', lang)))
export const sitePage = cache(async (lang: Locale, path: string) => {
  if (!Object.hasOwn(pages, path)) return
  const [page, blocks] = await Promise.all([byKey('pages', lang, pages[path]), sections(lang)])
  if (!page) return
  return {
    ...page,
    blocks: (page.sections ?? []).map((s) => blocks.get(idOf(s))).filter((s): s is Section => !!s),
  }
})
export const productPath = (p: Product) => `apps/${encodeURIComponent(p.routeSlug || p.key)}`
export const articlePath = (r: Resource, kind: Map<number, Row<'resource-types'>>) =>
  `${typePath(kind.get(idOf(r.resourceType))?.key || 'resources')}/${encodeURIComponent(r.routeSlug || r.slug)}`
export const related = cache(async (lang: Locale) => {
  const [products, resources, kinds, orgs, people, features, blocks, service] = await Promise.all([
    summaries(lang),
    articles(lang),
    types(lang),
    partners(lang),
    read('people', lang),
    read('features', lang),
    sections(lang),
    services(lang),
  ])
  return {
    products: index(products),
    resources: index(resources),
    kinds,
    organizations: index(orgs),
    people: index(people),
    features: index(features),
    sections: blocks,
    services: index(service),
  }
})
export type Related = Awaited<ReturnType<typeof related>>
export type Nav = { label: string; href: string; children: Nav[] }
export const navigation = cache(async (lang: Locale) => {
  const [menu, refs, cats, pageList] = await Promise.all([
    read('menus', lang, {}, 0, 100, 'position'),
    related(lang),
    catalogs(lang),
    read('pages', lang),
  ])
  const items = index(menu),
    categories = index(cats),
    pageMap = index(pageList)
  function entry(m: Menu, level = 0): Nav {
    const children: Nav[] = []
    if (level < 4)
      for (const item of m.items ?? []) {
        const id = idOf(item.value),
          table = item.relationTo
        if (table === 'menus') {
          const sub = items.get(id)
          if (sub) children.push(entry(sub, level + 1))
          continue
        }
        if (table === 'pages') {
          const page = pageMap.get(id),
            path = Object.keys(pages).find((k) => pages[k] === page?.key)
          if (page && path !== undefined)
            children.push({ label: page.title, href: localLink(lang, `/${path}`), children: [] })
          continue
        }
        const value = table === 'catalogs' ? categories.get(id) : refs[table].get(id)
        if (!value) continue
        const url =
          table === 'catalogs'
            ? `/apps/category/${categories.get(id)?.key}`
            : table === 'products'
              ? `/${productPath(refs.products.get(id)!)}`
              : table === 'resources'
                ? `/${articlePath(refs.resources.get(id)!, refs.kinds)}`
                : table === 'services'
                  ? `/services/${refs.services.get(id)?.key}`
                  : table === 'features'
                    ? refs.features.get(id)?.links?.[0]?.url
                    : refs.organizations.get(id)?.websiteUrl
        children.push({ label: value.title, href: localLink(lang, url), children: [] })
      }
    return { label: m.title, href: localLink(lang, m.url), children }
  }
  const group = (name: Menu['placement']) =>
    menu.filter((m) => m.placement === name).map((m) => entry(m))
  return {
    main: group('MainMenu'),
    right: group('RightMenu').flatMap((m) => m.children),
    bottom: group('BottomMenu').flatMap((m) => m.children),
    legal: group('FooterMenu').flatMap((m) => m.children),
  }
})
export const productList = cache(async (lang: Locale, category: string, tag: string, q: string) => {
  const [products, cats, topics] = await Promise.all([summaries(lang), catalogs(lang), tags(lang)])
  const current = cats.find((c) => c.key === category),
    topic = topics.find((t) => t.key === tag)
  if ((category && !current) || (tag && !topic)) return
  const ids = new Set([current?.id])
  for (let size = 0; size !== ids.size;) {
    size = ids.size
    for (const c of cats) if (c.parents?.some((p) => ids.has(idOf(p)))) ids.add(c.id)
  }
  const names = index(topics)
  const filtered = products.filter(
    (p) =>
      (!current || p.catalogs?.some((c) => ids.has(idOf(c)))) &&
      (!topic || p.topics?.some((t) => idOf(t) === topic.id)) &&
      [
        p.key,
        p.title,
        p.trademark,
        p.summary,
        ...(p.keywords ?? []),
        ...(p.topics?.map((t) => names.get(idOf(t))?.title) ?? []),
      ]
        .join(' ')
        .toLowerCase()
        .includes(q.toLowerCase()),
  )
  return { filtered, cats, topics, current, topic }
})
export const productDetail = cache(async (lang: Locale, slug: string) => {
  const [here, there] = await Promise.all([summaries(lang), summaries(other(lang))])
  const id =
    here.find((p) => p.routeSlug === slug || p.key === slug)?.id ??
    there.find((p) => p.routeSlug === slug)?.id
  if (!id) return
  const [product] = await read('products', lang, { id: { equals: id } }, 1, 1)
  return {
    product,
    path: productPath(product),
    alternate: productPath(there.find((p) => p.id === id)!),
  }
})
export const resourceList = cache(async (lang: Locale, kind: string, q: string) => {
  const [kinds, list] = await Promise.all([types(lang), articles(lang)])
  const current = [...kinds.values()].find((t) => typePath(t.key) === kind)
  if (kind !== 'resources' && !current) return
  const filtered = list.filter(
    (r) =>
      (!current || idOf(r.resourceType) === current.id) &&
      [r.title, r.subTitle, r.description, r.slug]
        .join(' ')
        .toLowerCase()
        .includes(q.toLowerCase()),
  )
  return { kinds, filtered, current }
})
export const resourceDetail = cache(async (lang: Locale, slug: string) => {
  const [here, there, kinds] = await Promise.all([
    articles(lang),
    articles(other(lang)),
    types(lang),
  ])
  const id =
    here.find((r) => r.slug === slug || r.routeSlug === slug)?.id ??
    there.find((r) => r.routeSlug === slug)?.id
  if (!id) return
  const [resource] = await read('resources', lang, { id: { equals: id } }, 1, 1)
  return {
    resource,
    path: articlePath(resource, kinds),
    alternate: articlePath(
      there.find((r) => r.id === id)!,
      kinds,
    ),
  }
})
