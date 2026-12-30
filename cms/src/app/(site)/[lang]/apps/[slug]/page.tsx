import { notFound, permanentRedirect } from 'next/navigation'
import { ProductDetail } from '@/components/site/ProductDetail'
import { SiteShell } from '@/components/site/SiteShell'
import { pageMetadata, resolveLocale } from '@/components/site/route-utils'
import { other, pathFor } from '@/data/routes'
import { productDetail, productList } from '@/data/site'

type Props = { params: Promise<{ lang: string; slug: string }> }

async function resolve(props: Props) {
  const { lang: code, slug } = await props.params
  const lang = resolveLocale(code, ['apps', slug])
  const detail = await productDetail(lang, slug)
  if (!detail) {
    if ((await productList(lang, slug.trim(), '', ''))?.current)
      permanentRedirect(pathFor(lang, `apps/category/${encodeURIComponent(slug.trim())}`))
    notFound()
  }
  const current = `apps/${encodeURIComponent(slug)}`
  if (detail.path !== current) permanentRedirect(pathFor(lang, detail.path))
  return { lang, detail, path: detail.path, alternate: detail.alternate }
}

export async function generateMetadata(props: Props) {
  const { lang, detail } = await resolve(props)
  return pageMetadata({
    lang,
    path: detail.path,
    alternate: detail.alternate,
    title: detail.product.seoTitle || detail.product.title,
    description: detail.product.seoDescription || detail.product.summary,
  })
}

export default async function ProductPage(props: Props) {
  const { lang, detail, alternate } = await resolve(props)
  return (
    <SiteShell lang={lang} alternate={pathFor(other(lang), alternate)}>
      <ProductDetail lang={lang} product={detail.product} />
    </SiteShell>
  )
}
