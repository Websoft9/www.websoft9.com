import { notFound } from 'next/navigation'
import { SiteShell } from '@/components/site/SiteShell'
import { pageMetadata, resolveLocale } from '@/components/site/route-utils'
import { other, pathFor } from '@/data/routes'
import { SuccessView } from './_components/SuccessView'
import { draft } from './_fixtures/copy'

type Props = { params: Promise<{ lang: string }> }

async function previewLocale({ params }: Props) {
  if (process.env.NODE_ENV !== 'development') notFound()
  return resolveLocale((await params).lang, ['customer-success'])
}

export async function generateMetadata(props: Props) {
  const lang = await previewLocale(props)
  const copy = draft[lang]
  return pageMetadata({
    lang,
    path: 'customer-success',
    title: copy.seoTitle,
    description: copy.seoDescription,
    noindex: true,
  })
}

export default async function CustomerSuccessPage(props: Props) {
  const lang = await previewLocale(props)
  return (
    <SiteShell lang={lang} alternate={pathFor(other(lang), 'customer-success')}>
      <SuccessView
        copy={draft[lang]}
        contactHref={pathFor(lang, 'contact-us')}
        servicesHref={pathFor(lang, 'services')}
        customersHref={pathFor(lang, 'customers')}
        caseHref={pathFor(lang, 'case')}
      />
    </SiteShell>
  )
}
