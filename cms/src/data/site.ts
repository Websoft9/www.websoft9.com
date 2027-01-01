import { cache } from 'react'
import { unstable_cache } from 'next/cache'
import { getCloudflareContext } from '@opennextjs/cloudflare'
import { getPayload, type Where } from 'payload'
import config from '@payload-config'
import type { Config, Product, Resource, Menu } from '@/payload-types'
import { type Locale, pages, typePath, other, localLink } from './routes'
import { siteCopy } from './site-copy'

type Table = Exclude<keyof Config['collections'], 'users' | 'content-reviews'>
type Row<T extends Table> = Config['collections'][T]
const cms = cache(() => getPayload({ config }))

const summaryFields = [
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
]
const articleFields = [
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
  'customers',
]
const serviceFields = [
  'key',
  'title',
  'summary',
  'overview',
  'imageUrl',
  'offers',
  'tasks',
  'values',
  'buyRemark',
  'cases',
  'products',
  'seoTitle',
  'seoDescription',
]
const organizationFields = ['key', 'title', 'logo', 'description', 'websiteUrl']
const peopleFields = ['title', 'role', 'reviews']
const featureFields = ['key', 'title', 'subtitle', 'description', 'imageUrl', 'links']
const catalogFields = ['key', 'title', 'parents', 'position']
const typeFields = ['key', 'title']
const tagFields = ['key', 'title']
const menuFields = ['key', 'title', 'placement', 'position', 'url', 'items']
const productDetailFields = [
  'key',
  'routeSlug',
  'title',
  'trademark',
  'summary',
  'overview',
  'description',
  'seoTitle',
  'seoDescription',
  'logoAsset',
  'websiteUrl',
  'githubUrl',
  'license',
  'operatingSystems',
  'programmingLanguages',
  'pricingModels',
  'catalogs',
  'topics',
  'highlights',
  'distribution',
  'screenshots',
  'faq',
  'relatedApps',
]
const resourceDetailFields = [
  'slug',
  'routeSlug',
  'resourceType',
  'title',
  'subTitle',
  'description',
  'content',
  'seoTitle',
  'seoDescription',
  'imageUrl',
  'downloadUrl',
  'publishedAt',
  'authors',
  'customers',
  'features',
  'products',
  'services',
  'relatedResources',
  'featureList',
  'actions',
]

// Public reads use one upstream query. `limit: 0` disables Payload pagination and the
// extra COUNT query; callers that need only one record pass `limit: 1`.
async function query<T extends Table>(
  collection: T,
  locale: Locale,
  where: Where = {},
  depth = 0,
  limit = 0,
  sort = 'id',
  fields?: string[],
) {
  const api = await cms()
  const find = api.find.bind(api) as unknown as (
    input: Record<string, unknown>,
  ) => Promise<{ docs: Row<T>[] }>
  const set = await find({
    collection,
    locale,
    overrideAccess: false,
    depth,
    where,
    sort,
    limit,
    pagination: false,
    ...(fields ? { select: Object.fromEntries(fields.map((f) => [f, true])) } : {}),
  })
  return set.docs as Row<T>[]
}
// Cache only public reads. Collection, locale, filters and projection participate in the key.
const read = unstable_cache(query, ['site-public-v2'], { revalidate: 120 }) as typeof query

type SiteSettingsContent = {
  siteName?: string | null
  tagline?: string | null
  description?: string | null
  defaultSeoTitle?: string | null
  defaultSeoDescription?: string | null
  announcement?: {
    enabled?: boolean | null
    label?: string | null
    message?: string | null
    linkLabel?: string | null
    linkUrl?: string | null
  } | null
}

type HomepageContent = {
  hero?: {
    eyebrow?: string | null
    title?: string | null
    description?: string | null
    primaryLabel?: string | null
    primaryUrl?: string | null
    secondaryLabel?: string | null
    secondaryUrl?: string | null
  } | null
  capabilitiesTitle?: string | null
  capabilitiesDescription?: string | null
  capabilities?: { title?: string | null; description?: string | null }[] | null
  featuredTitle?: string | null
  featuredDescription?: string | null
  featuredProducts?: (number | { id: number })[] | null
  servicesTitle?: string | null
  servicesDescription?: string | null
  resourcesTitle?: string | null
  resourcesDescription?: string | null
  cta?: {
    title?: string | null
    description?: string | null
    label?: string | null
    url?: string | null
  } | null
}

const readGlobal = unstable_cache(
  async (slug: string, locale: Locale) => {
    const api = await cms()
    const find = api.findGlobal.bind(api) as unknown as (
      input: Record<string, unknown>,
    ) => Promise<unknown>
    return find({ slug, locale, depth: 0, overrideAccess: false })
  },
  ['site-globals-v1'],
  { revalidate: 120 },
)

export const siteSettings = cache(async (lang: Locale) => {
  const raw = (await readGlobal('site-settings', lang)) as SiteSettingsContent | undefined
  const copy = siteCopy[lang]
  const announcement = copy.announcement
  return {
    siteName: raw?.siteName || 'Websoft9',
    tagline: raw?.tagline || '',
    description: raw?.description || copy.description,
    defaultSeoTitle: raw?.defaultSeoTitle || '',
    defaultSeoDescription: raw?.defaultSeoDescription || '',
    announcement: {
      enabled: raw?.announcement?.enabled ?? announcement.enabled,
      label: raw?.announcement?.label || announcement.label,
      message: raw?.announcement?.message || announcement.message,
      linkLabel: raw?.announcement?.linkLabel || announcement.linkLabel,
      linkUrl: raw?.announcement?.linkUrl || announcement.linkUrl,
    },
  }
})

export const homepage = cache(async (lang: Locale) => {
  const copy = siteCopy[lang].home
  const [raw, productData, serviceData, resourceData] = await Promise.all([
    readGlobal('homepage', lang) as Promise<HomepageContent | undefined>,
    productList(lang, '', '', ''),
    services(lang),
    resourceList(lang, 'resources', ''),
  ])
  const content = raw ?? {}
  const allProducts = productData?.filtered ?? []
  const selectedIds = idsOf(content.featuredProducts)
  const selectedProducts = selectedIds.length
    ? selectedIds
        .map((id) => allProducts.find((product) => product.id === id))
        .filter((product): product is NonNullable<typeof product> => !!product)
    : []
  const products = (selectedProducts.length ? selectedProducts : allProducts).slice(0, 6)
  const capabilities = content.capabilities?.length
    ? content.capabilities
        .filter((item) => item?.title)
        .map((item) => ({ title: item.title || '', description: item.description || '' }))
    : copy.capabilities
  const hero = {
    eyebrow: content.hero?.eyebrow || copy.hero.eyebrow,
    title: content.hero?.title || copy.hero.title,
    description: content.hero?.description || copy.hero.description,
    primary: {
      label: content.hero?.primaryLabel || copy.hero.primary.label,
      url: content.hero?.primaryUrl || copy.hero.primary.url,
    },
    secondary: {
      label: content.hero?.secondaryLabel || copy.hero.secondary.label,
      url: content.hero?.secondaryUrl || copy.hero.secondary.url,
    },
  }
  return {
    hero,
    capabilitiesTitle: content.capabilitiesTitle || copy.capabilitiesTitle,
    capabilitiesDescription: content.capabilitiesDescription || copy.capabilitiesDescription,
    capabilities,
    featuredTitle: content.featuredTitle || copy.featuredTitle,
    featuredDescription: content.featuredDescription || copy.featuredDescription,
    servicesTitle: content.servicesTitle || copy.servicesTitle,
    servicesDescription: content.servicesDescription || copy.servicesDescription,
    resourcesTitle: content.resourcesTitle || copy.resourcesTitle,
    resourcesDescription: content.resourcesDescription || copy.resourcesDescription,
    cta: {
      title: content.cta?.title || copy.cta.title,
      description: content.cta?.description || copy.cta.description,
      primary: {
        label: content.cta?.label || copy.cta.primary.label,
        url: content.cta?.url || copy.cta.primary.url,
      },
    },
    products,
    services: serviceData.slice(0, 3),
    resources: (resourceData?.filtered ?? []).slice(0, 3),
    kinds: resourceData?.kinds ?? new Map(),
  }
})

const mediaBase = () => (process.env.MEDIA_PUBLIC_URL || '').replace(/\/+$/, '')
let mediaBasePromise: Promise<string> | undefined
async function resolveMediaBase() {
  if (!mediaBasePromise)
    mediaBasePromise = (async () => {
      let base = mediaBase()
      if (!base) {
        try {
          const { env } = await getCloudflareContext({ async: true })
          base = (env as CloudflareEnv & { MEDIA_PUBLIC_URL?: string }).MEDIA_PUBLIC_URL || ''
        } catch {}
      }
      return base.replace(/\/+$/, '')
    })()
  return mediaBasePromise
}
export const mediaURL = (filename: string, base = mediaBase()) => {
  const path = encodeURIComponent(filename)
  return base ? `${base}/${path}` : `/api/media/file/${path}`
}

export const byKey = cache(
  async <T extends Table>(table: T, lang: Locale, key: string, depth = 0, fields?: string[]) =>
    (await read(table, lang, { key: { equals: key } }, depth, 1, 'id', fields))[0],
)
export const idOf = (v: number | { id: number }) => (typeof v === 'number' ? v : v?.id)
export const obj = <T extends object>(v: T | number | null | undefined) =>
  typeof v === 'object' && v ? v : undefined
const index = <T extends { id: number }>(docs: T[]) => new Map(docs.map((d) => [d.id, d]))
const idsOf = <T>(values?: (number | T | null)[] | null) => [
  ...new Set(
    (values ?? [])
      .map((value) => (typeof value === 'number' ? value : (value as { id?: number } | null)?.id))
      .filter((value): value is number => typeof value === 'number'),
  ),
]
async function recordsByIds<T extends Table>(
  table: T,
  lang: Locale,
  ids: number[],
  fields: string[],
) {
  if (!ids.length) return [] as Row<T>[]
  return read(table, lang, { id: { in: ids } }, 0, 0, 'id', fields)
}
const empty = <T extends { id: number }>() => new Map<number, T>()

const assets = cache(async (lang: Locale) =>
  index(await read('assets', lang, {}, 0, 0, 'id', ['file', 'url'])),
)
export type ImageFiles = Awaited<ReturnType<typeof images>>

export const images = cache(async (lang: Locale) => {
  const [files, logos, base] = await Promise.all([
    read('media', lang, {}, 0, 0, 'id', ['sourceUrl', 'filename']),
    assets(lang),
    resolveMediaBase(),
  ])
  const byId = index(files)
  const byUrl = new Map(
    files
      .filter((f) => f.sourceUrl)
      .map((f) => [f.sourceUrl, mediaURL(f.filename!, base)]),
  )
  return {
    src: (raw?: string | null) => (raw ? (byUrl.get(raw) ?? raw) : ''),
    logo: (id?: number) => {
      const asset = logos.get(id!)
      const file = byId.get(idOf(asset?.file))
      return file ? mediaURL(file.filename!, base) : asset?.url || ''
    },
  }
})
const types = cache(async (lang: Locale) =>
  index(await read('resource-types', lang, {}, 0, 0, 'id', typeFields)),
)
const summaries = cache(async (lang: Locale) =>
  read('products', lang, {}, 0, 0, '-hot', summaryFields),
)
const articles = cache(async (lang: Locale) =>
  read('resources', lang, {}, 0, 0, '-publishedAt', articleFields),
)
// D1 filters localized columns before Payload applies fallback. Filter the resolved records.
export const downloads = cache(async (lang: Locale) =>
  (await articles(lang)).filter((article) => article.downloadUrl),
)
export const catalogs = cache(async (lang: Locale) => {
  const rows = await read('catalogs', lang, {}, 0, 0, 'position', catalogFields)
  const root = rows.find((c) => c.key === 'product')
  const included = new Set([root?.id])
  for (let size = 0; size !== included.size;) {
    size = included.size
    for (const row of rows)
      if (row.parents?.some((p) => included.has(idOf(p)))) included.add(row.id)
  }
  return rows.filter((c) => included.has(c.id) && c.id !== root?.id)
})
const tags = cache(async (lang: Locale) =>
  read('tags', lang, {}, 0, 0, 'id', tagFields),
)
export const services = cache(async (lang: Locale) =>
  read('services', lang, {}, 0, 0, 'key', serviceFields),
)
export const allFeatures = cache(async (lang: Locale) =>
  read('features', lang, {}, 0, 0, 'id', featureFields),
)
export const featuresByKeys = cache(async (lang: Locale, keys: string[]) => {
  const order = new Map(keys.map((key, index) => [key, index]))
  return (await allFeatures(lang))
    .filter((feature) => order.has(feature.key))
    .sort((a, b) => (order.get(a.key) ?? 0) - (order.get(b.key) ?? 0))
})
export const partners = cache(async (lang: Locale) =>
  read('organizations', lang, {}, 0, 0, 'key', organizationFields),
)
export const customerStories = cache(async (lang: Locale) => {
  const [kinds, rows] = await Promise.all([types(lang), articles(lang)])
  const kind = [...kinds.values()].find((item) => item.key === 'case')
  return {
    kinds,
    kind,
    stories: kind ? rows.filter((row) => idOf(row.resourceType) === kind.id) : [],
  }
})
export const customerOrganizations = cache(async (lang: Locale) => {
  const [rows, organizations] = await Promise.all([
    read('resources', lang, {}, 0, 0, 'id', ['customers']),
    partners(lang),
  ])
  const ids = new Set(rows.flatMap((row) => idsOf(row.customers)))
  return organizations.filter((organization) => ids.has(organization.id))
})
export const productPath = (p: Pick<Product, 'key' | 'routeSlug'>) =>
  `apps/${encodeURIComponent(p.routeSlug || p.key)}`
export const articlePath = (
  r: Pick<Resource, 'slug' | 'routeSlug' | 'resourceType'>,
  kind: Map<number, Row<'resource-types'>>,
) => `${typePath(kind.get(idOf(r.resourceType))?.key || 'resources')}/${encodeURIComponent(r.routeSlug || r.slug)}`
export type Related = {
  products: Map<number, Row<'products'>>
  resources: Map<number, Row<'resources'>>
  kinds: Map<number, Row<'resource-types'>>
  organizations: Map<number, Row<'organizations'>>
  people: Map<number, Row<'people'>>
  features: Map<number, Row<'features'>>
  services: Map<number, Row<'services'>>
}

async function summariesWhere(lang: Locale, where: Where) {
  return read('products', lang, where, 0, 0, '-hot', summaryFields)
}
async function relatedFrom(
  lang: Locale,
  source: {
    products?: number[]
    productKeys?: string[]
    resources?: number[]
    organizations?: number[]
    people?: number[]
    features?: number[]
    services?: number[]
    allResources?: boolean
    allServices?: boolean
    allOrganizations?: boolean
  },
) {
  const productClauses: Where[] = []
  if (source.productKeys?.length) productClauses.push({ key: { in: source.productKeys } })
  if (source.products?.length) productClauses.push({ id: { in: source.products } })
  const [products, resources, kinds, organizations, people, features, service] =
    await Promise.all([
      productClauses.length
        ? summariesWhere(
            lang,
            productClauses.length === 1 ? productClauses[0] : { or: productClauses },
          )
        : ([] as Row<'products'>[]),
      source.allResources
        ? articles(lang)
        : recordsByIds('resources', lang, source.resources ?? [], articleFields),
      types(lang),
      source.allOrganizations
        ? partners(lang)
        : recordsByIds('organizations', lang, source.organizations ?? [], organizationFields),
      recordsByIds('people', lang, source.people ?? [], peopleFields),
      recordsByIds('features', lang, source.features ?? [], featureFields),
      source.allServices
        ? services(lang)
        : recordsByIds('services', lang, source.services ?? [], serviceFields),
    ])
  return {
    products: index(products),
    resources: index(resources),
    kinds,
    organizations: index(organizations),
    people: index(people),
    features: index(features),
    services: index(service),
  } satisfies Related
}

export async function relatedForProduct(lang: Locale, product: Product) {
  return relatedFrom(lang, {
    products: idsOf(product.relatedApps),
    allResources: true,
  })
}

export async function relatedForResource(lang: Locale, resource: Resource) {
  return relatedFrom(lang, {
    products: idsOf(resource.products),
    resources: idsOf(resource.relatedResources),
    organizations: idsOf(resource.customers),
    people: idsOf(resource.authors),
    features: idsOf(resource.features),
    services: idsOf(resource.services),
  })
}

export async function relatedForService(lang: Locale, service: Config['collections']['services']) {
  return relatedFrom(lang, {
    products: idsOf(service.products),
    resources: idsOf(service.cases),
  })
}

export type NavCard = {
  eyebrow: string
  title: string
  description?: string
  href: string
  image?: string
  meta?: string
}
export type Nav = { label: string; href: string; children: Nav[]; card?: NavCard }
type NavGroup = { label: string; items: { label: string; href: string }[] }
const resourceMenuGroups: Record<Locale, NavGroup[]> = {
  'en-US': [
    {
      label: 'About US',
      items: [
        { label: 'Company', href: '/about-us' },
        { label: 'Customers', href: '/customers' },
        { label: 'Success stories', href: '/case' },
        { label: 'Awards', href: '/awards' },
        { label: 'Certificates', href: '/certificates' },
        { label: 'Events', href: '/events' },
        { label: 'Brand', href: 'https://design.websoft9.com/' },
        { label: 'Gift shop', href: '/shop' },
        { label: 'Vacancies', href: '/careers' },
        { label: 'Contacts', href: '/contact-us' },
      ],
    },
    {
      label: 'Support',
      items: [
        { label: 'Help Center', href: 'https://support.websoft9.com/en/docs/helpdesk' },
        { label: 'Documentation', href: 'https://support.websoft9.com/en/docs/' },
        { label: 'Education', href: '/education' },
        ...(process.env.NODE_ENV === 'development'
          ? [{ label: 'Customer success', href: '/customer-success' }]
          : []),
        { label: 'Webinars', href: '/webinars' },
        { label: 'White papers', href: '/whitepapers' },
      ],
    },
    {
      label: 'Community',
      items: [
        { label: 'Forum', href: 'https://community.websoft9.com/' },
        { label: 'Blog', href: '/blog' },
        { label: 'Open source', href: 'https://github.com/Websoft9' },
        { label: 'Chatroom', href: 'https://community.websoft9.com/' },
      ],
    },
  ],
  'zh-CN': [
    {
      label: '关于我们',
      items: [
        { label: '公司', href: '/about-us' },
        { label: '客户', href: '/customers' },
        { label: '客户故事', href: '/case' },
        { label: '荣誉奖项', href: '/awards' },
        { label: '资质证书', href: '/certificates' },
        { label: '活动', href: '/events' },
        { label: '品牌', href: 'https://design.websoft9.com/' },
        { label: '周边商城', href: '/shop' },
        { label: '招聘', href: '/careers' },
        { label: '联系我们', href: '/contact-us' },
      ],
    },
    {
      label: '支持',
      items: [
        { label: '帮助中心', href: 'https://support.websoft9.com/docs/helpdesk' },
        { label: '文档', href: 'https://support.websoft9.com/docs/' },
        { label: '学院', href: '/education' },
        ...(process.env.NODE_ENV === 'development'
          ? [{ label: '客户成功', href: '/customer-success' }]
          : []),
        { label: '网络研讨会', href: '/webinars' },
        { label: '白皮书', href: '/whitepapers' },
      ],
    },
    {
      label: '社区',
      items: [
        { label: '论坛', href: 'https://community.websoft9.com/' },
        { label: '博客', href: '/blog' },
        { label: '开源', href: 'https://github.com/Websoft9' },
        { label: '聊天室', href: 'https://community.websoft9.com/' },
      ],
    },
  ],
}
const solutionsMenuGroups: Record<Locale, NavGroup[]> = {
  'en-US': [
    {
      label: 'General',
      items: [
        { label: 'Content marketing', href: '/solutions/martech' },
        { label: 'Customer management', href: '/solutions/digital-transformation' },
        { label: 'Knowledge collaboration', href: '/solutions/open-knowledge-base' },
        { label: 'Metadata platform', href: '/solutions/ecm' },
        { label: 'E-commerce', href: '/solutions/ecommerce' },
      ],
    },
    {
      label: 'Industries',
      items: [
        { label: 'Education & research', href: '/solutions/higher-education' },
        { label: 'Manufacturing', href: '/solutions/digital-supply-chain' },
        { label: 'Consulting & think tanks', href: '/solutions/open-knowledge-base' },
        { label: 'Enterprise services', href: '/solutions/digital-transformation' },
      ],
    },
  ],
  'zh-CN': [
    {
      label: '通用',
      items: [
        { label: '内容营销', href: '/solutions/martech' },
        { label: '客户管理', href: '/solutions/digital-transformation' },
        { label: '知识协作', href: '/solutions/open-knowledge-base' },
        { label: '元数据平台', href: '/solutions/ecm' },
        { label: '电子商务', href: '/solutions/ecommerce' },
      ],
    },
    {
      label: '行业',
      items: [
        { label: '教育研究', href: '/solutions/higher-education' },
        { label: '制造', href: '/solutions/digital-supply-chain' },
        { label: '咨询智库', href: '/solutions/open-knowledge-base' },
        { label: '企业服务', href: '/solutions/digital-transformation' },
      ],
    },
  ],
}
export const navigation = cache(async (lang: Locale) => {
  const [menu, cats] = await Promise.all([
    read('menus', lang, {}, 0, 0, 'position', menuFields),
    catalogs(lang),
  ])
  const items = index(menu)
  const referenced = {
    pages: new Set<number>(),
    features: new Set<number>(),
    products: new Set<number>(),
    resources: new Set<number>(),
    services: new Set<number>(),
    organizations: new Set<number>(),
  }
  for (const m of menu)
    for (const item of m.items ?? []) {
      const id = idOf(item.value)
      if (item.relationTo === 'menus' || item.relationTo === 'catalogs') continue
      const bucket = referenced[item.relationTo as keyof typeof referenced]
      if (bucket) bucket.add(id)
    }
  const [pageList, featureList, productList, resourceRefs, serviceList, orgList, kinds] =
    await Promise.all([
      recordsByIds('pages', lang, [...referenced.pages], ['title', 'key']),
      recordsByIds('features', lang, [...referenced.features], ['title', 'links']),
      recordsByIds('products', lang, [...referenced.products], ['key', 'routeSlug', 'title']),
      recordsByIds('resources', lang, [...referenced.resources], [
        'slug',
        'routeSlug',
        'title',
        'resourceType',
      ]),
      recordsByIds('services', lang, [...referenced.services], ['key', 'title']),
      recordsByIds('organizations', lang, [...referenced.organizations], ['title', 'websiteUrl']),
      types(lang),
    ])
  const categories = index(cats),
    pageMap = index(pageList)
  const refs = {
    products: index(productList),
    resources: index(resourceRefs),
    kinds,
    organizations: index(orgList),
    people: empty<Row<'people'>>(),
    features: index(featureList),
    services: index(serviceList),
  } satisfies Related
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
  const barePath = (href: string) =>
    href
      .replace(/^https?:\/\/[^/]+/i, '')
      .replace(/^\/(?:zh-CN|en-US|zh|en)(?=\/|$)/, '')
      .replace(/\/+$/, '') || '/'
  const pathsIn = (item: Nav): Set<string> => {
    const paths = new Set<string>()
    const visit = (node: Nav) => {
      if (node.href) paths.add(barePath(node.href))
      node.children.forEach(visit)
    }
    visit(item)
    return paths
  }
  const pageCard = (key: string, href: string, title?: string): NavCard => {
    const page = siteCopy[lang].pages[key as keyof (typeof siteCopy)['en-US']['pages']]
    return {
      eyebrow: page.kicker,
      title: title || page.title,
      description: page.description,
      href: localLink(lang, href),
    }
  }
  const plainText = (value?: string | null) =>
    (value || '')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/[*_`#>~]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
  const main = group('MainMenu')
  const menuPaths = main.map(pathsIn)
  let featuredResourceCard: NavCard | undefined
  if (menuPaths.some((paths) => paths.has('/resources'))) {
    const [resourceData, files] = await Promise.all([
      resourceList(lang, 'resources', ''),
      images(lang),
    ])
    const latest = resourceData?.filtered.find((resource) => resource.imageUrl)
    if (latest && resourceData) {
      const kind = resourceData.kinds.get(idOf(latest.resourceType))
      featuredResourceCard = {
        eyebrow: kind?.title || siteCopy[lang].pages.resources.kicker,
        title: latest.title,
        description: plainText(latest.subTitle || latest.description) || siteCopy[lang].pages.resources.description,
        href: localLink(lang, `/${articlePath(latest, resourceData.kinds)}`),
        image: files.src(latest.imageUrl),
        meta: latest.publishedAt
          ? new Date(latest.publishedAt).toLocaleDateString(lang, {
              day: 'numeric',
              month: 'short',
              timeZone: 'UTC',
              year: 'numeric',
            })
          : undefined,
      }
    }
  }
  main.forEach((item, index) => {
    const paths = menuPaths[index]
    const cardTitle = item.children.find((child) => !child.children.length && child.label)?.label
    if (paths.has('/resources'))
      item.card = featuredResourceCard ?? pageCard('resources', '/resources', cardTitle)
    else if (paths.has('/apps')) item.card = pageCard('apps', '/apps', cardTitle)
    else if (paths.has('/partner'))
      item.card = pageCard('partner', '/become-partner', cardTitle)
  })
  const resourceIndex = menuPaths.findIndex((paths) => paths.has('/resources'))
  if (resourceIndex >= 0)
    main[resourceIndex].children = resourceMenuGroups[lang].map((group) => ({
      label: group.label,
      href: '',
      children: group.items.map((item): Nav => ({
        label: item.label,
        href: localLink(lang, item.href),
        children: [],
      })),
    }))
  const groupNav = (groups: NavGroup[]): Nav[] =>
    groups.map((group) => ({
      label: group.label,
      href: '',
      children: group.items.map((item): Nav => ({
        label: item.label,
        href: localLink(lang, item.href),
        children: [],
      })),
    }))
  const copy = lang === 'zh-CN'
    ? {
        apps: '应用中心',
        solutions: '解决方案',
        solutionsCardTitle: '按场景与行业查找解决方案',
        solutionsCardDescription: '浏览通用业务场景与行业实践，了解 Websoft9 如何落地。',
      }
    : {
        apps: 'Applications',
        solutions: 'Solutions',
        solutionsCardTitle: 'Find solutions by scenario and industry',
        solutionsCardDescription:
          'Explore cross-industry scenarios and industry practices to see how Websoft9 applies.',
      }
  const solutionsItem: Nav = {
    label: copy.solutions,
    href: localLink(lang, '/solutions'),
    children: groupNav(solutionsMenuGroups[lang]),
    card: {
      eyebrow: copy.solutions,
      title: copy.solutionsCardTitle,
      description: copy.solutionsCardDescription,
      href: localLink(lang, '/solutions'),
    },
  }
  const productsIndex = menuPaths.findIndex(
    (paths) => paths.has('/features') && paths.has('/apps') && paths.has('/solutions'),
  )
  main.splice(productsIndex >= 0 ? productsIndex + 1 : 0, 0, {
    label: copy.apps,
    href: localLink(lang, '/apps'),
    children: [],
  }, solutionsItem)
  return {
    main,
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
  const here = await read(
    'products',
    lang,
    { or: [{ key: { equals: slug } }, { routeSlug: { equals: slug } }] },
    0,
    1,
    'id',
    ['key', 'routeSlug'],
  )
  const id =
    here[0]?.id ??
    (
      await read(
        'products',
        other(lang),
        { routeSlug: { equals: slug } },
        0,
        1,
        'id',
        ['key', 'routeSlug'],
      )
    )[0]?.id
  if (!id) return
  const [products, alternate] = await Promise.all([
    read('products', lang, { id: { equals: id } }, 0, 1, 'id', productDetailFields),
    read('products', other(lang), { id: { equals: id } }, 0, 1, 'id', [
      'key',
      'routeSlug',
    ]),
  ])
  const product = products[0]
  if (!product) return
  const [catalogRows, topicRows, licenseRows, pricingRows, languageRows] = await Promise.all([
    recordsByIds('catalogs', lang, idsOf(product.catalogs), ['key', 'title']),
    recordsByIds('tags', lang, idsOf(product.topics), ['key', 'title']),
    recordsByIds('licenses', lang, idsOf(product.license ? [product.license] : []), ['title']),
    recordsByIds('price-models', lang, idsOf(product.pricingModels), ['title']),
    recordsByIds(
      'programming-languages',
      lang,
      idsOf(product.programmingLanguages),
      ['title'],
    ),
  ])
  const catalogMap = index(catalogRows),
    topicMap = index(topicRows),
    licenseMap = index(licenseRows),
    pricingMap = index(pricingRows),
    languageMap = index(languageRows)
  const populated = {
    ...product,
    catalogs: product.catalogs?.map((v) => catalogMap.get(idOf(v)) ?? idOf(v)),
    topics: product.topics?.map((v) => topicMap.get(idOf(v)) ?? idOf(v)),
    license: product.license
      ? (licenseMap.get(idOf(product.license)) ?? idOf(product.license))
      : product.license,
    pricingModels: product.pricingModels?.map((v) => pricingMap.get(idOf(v)) ?? idOf(v)),
    programmingLanguages: product.programmingLanguages?.map(
      (v) => languageMap.get(idOf(v)) ?? idOf(v),
    ),
  } as Product
  return {
    product: populated,
    path: productPath(product),
    alternate: productPath(alternate[0] ?? product),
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
  const here = await read(
    'resources',
    lang,
    { or: [{ slug: { equals: slug } }, { routeSlug: { equals: slug } }] },
    0,
    1,
    'id',
    ['slug', 'routeSlug'],
  )
  const id =
    here[0]?.id ??
    (
      await read(
        'resources',
        other(lang),
        { routeSlug: { equals: slug } },
        0,
        1,
        'id',
        ['slug', 'routeSlug'],
      )
    )[0]?.id
  if (!id) return
  const [resources, alternate, kinds] = await Promise.all([
    read('resources', lang, { id: { equals: id } }, 0, 1, 'id', resourceDetailFields),
    read('resources', other(lang), { id: { equals: id } }, 0, 1, 'id', [
      'slug',
      'routeSlug',
      'resourceType',
    ]),
    types(lang),
  ])
  const resource = resources[0]
  if (!resource) return
  const authorIds = idsOf(resource.authors)
  const authors = await recordsByIds('people', lang, authorIds, ['title'])
  const authorMap = index(authors)
  const populated = {
    ...resource,
    authors: resource.authors?.map((v) => authorMap.get(idOf(v)) ?? idOf(v)),
  } as Resource
  return {
    resource: populated,
    path: articlePath(resource, kinds),
    alternate: articlePath(alternate[0] ?? resource, kinds),
  }
})
