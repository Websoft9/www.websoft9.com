import { notFound } from 'next/navigation'
import { SiteShell } from '@/components/site/SiteShell'
import { pageMetadata, resolveLocale } from '@/components/site/route-utils'
import { other, pathFor } from '@/data/routes'
import { ShopView } from './_components/ShopView'
import { draft } from './_fixtures/copy'

type Props = { params: Promise<{ lang: string }> }

async function previewLocale({ params }: Props) {
  if (process.env.NODE_ENV !== 'development') notFound()
  return resolveLocale((await params).lang, ['shop'])
}

export async function generateMetadata(props: Props) {
  const lang = await previewLocale(props)
  const copy = draft[lang]
  return pageMetadata({
    lang,
    path: 'shop',
    title: copy.seoTitle,
    description: copy.seoDescription,
    noindex: true,
  })
}

export default async function ShopPage(props: Props) {
  const lang = await previewLocale(props)
  return (
    <SiteShell lang={lang} alternate={pathFor(other(lang), 'shop')}>
      <ShopView
        copy={draft[lang]}
        brandHref="https://design.websoft9.com/"
        contactHref={pathFor(lang, 'contact-us')}
      />
    </SiteShell>
  )
}
