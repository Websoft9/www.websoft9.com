import config from '@payload-config'
import { getPayload } from 'payload'

import type { Config, Product } from '@/payload-types'
import type { AppCatalogItem } from '../types'

function resolveCategory(product: Product, locale: Config['locale']): string {
  const firstCatalog = product.catalogs?.[0]
  if (firstCatalog && typeof firstCatalog === 'object' && 'title' in firstCatalog) {
    if (firstCatalog.title) return firstCatalog.title
  }
  return locale === 'zh-CN' ? '未分类' : 'Uncategorized'
}

function toCatalogItem(product: Product, locale: Config['locale']): AppCatalogItem {
  const name = product.title || product.key
  const topics = product.topics?.flatMap((tag) =>
    typeof tag === 'object' && tag.title ? [tag.title] : [],
  )
  return {
    key: product.key,
    name,
    icon: name.slice(0, 2).toUpperCase(),
    category: resolveCategory(product, locale),
    tagline:
      product.summary ||
      product.overview ||
      product.description ||
      (locale === 'zh-CN' ? '暂无描述' : 'No description'),
    tags: topics?.length ? topics : (product.tags?.map((tag) => tag.name).filter(Boolean) ?? []),
    rating: typeof product.review === 'number' ? product.review : 0,
    deploys: typeof product.hot === 'number' ? product.hot.toLocaleString(locale) : '—',
    version: product.distribution?.[0]?.versions?.[0] || 'Latest',
    source: 'payload',
    status: 'online',
    featured: product.featured ?? false,
    websiteUrl: product.websiteUrl || undefined,
  }
}

/**
 * Payload CMS adapter. Uses the Local API inside the same Next.js Worker, so no
 * HTTP round-trip or CORS setup is needed.
 *
 * Returns an empty list instead of failing the page when the CMS is unreachable
 * or has not been seeded yet; the catalog aggregator also serves other sources.
 */
export async function getPayloadProducts(
  locale: Config['locale'] = 'zh-CN',
): Promise<AppCatalogItem[]> {
  try {
    const payload = await getPayload({ config })
    const result = await payload.find({
      collection: 'products',
      locale,
      overrideAccess: false,
      limit: 24,
      sort: '-hot',
      depth: 1,
    })

    return result.docs.map((product) => toCatalogItem(product, locale))
  } catch (error) {
    console.error('[data/payload-products] Failed to query Payload products:', error)
    return []
  }
}
