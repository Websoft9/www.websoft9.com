import { getExternalCatalog } from './sources/external-apps'
import { getPayloadProducts } from './sources/payload-products'
import type { AppCatalogItem, AppCatalogResult } from './types'
import type { Config } from '@/payload-types'

/**
 * Data access layer (DAL) entry point for the app catalog demo.
 *
 * Pages and components only depend on this function, not on Payload or any
 * upstream API directly. New data sources can be added as adapters in
 * `sources/` and merged here without touching the UI.
 */
export async function getAppCatalog(locale: Config['locale'] = 'zh-CN'): Promise<AppCatalogResult> {
  const [cmsProducts, externalApps] = await Promise.all([
    getPayloadProducts(locale),
    getExternalCatalog(locale),
  ])

  const merged = new Map<string, AppCatalogItem>()

  // External catalog first, then CMS records so CMS data wins on duplicate keys.
  for (const app of externalApps) {
    merged.set(app.key, app)
  }
  for (const product of cmsProducts) {
    merged.set(product.key, product)
  }

  const apps = [...merged.values()].sort((a, b) => {
    if (Number(Boolean(b.featured)) !== Number(Boolean(a.featured))) {
      return Number(Boolean(b.featured)) - Number(Boolean(a.featured))
    }
    return b.rating - a.rating
  })

  return {
    apps,
    cmsCount: cmsProducts.length,
    externalCount: externalApps.length,
    generatedAt: new Date().toISOString(),
  }
}
