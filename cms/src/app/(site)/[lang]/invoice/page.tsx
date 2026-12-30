import { SiteShell } from '@/components/site/SiteShell'
import { PageHero } from '@/components/site/PageHero'
import { pageMetadata, resolveLocale } from '@/components/site/route-utils'
import { other, pathFor } from '@/data/routes'
import { siteCopy } from '@/data/site-copy'

type Props = { params: Promise<{ lang: string }> }

async function resolve(props: Props) {
  const { lang: code } = await props.params
  return resolveLocale(code)
}

export async function generateMetadata(props: Props) {
  const lang = await resolve(props)
  const copy = siteCopy[lang].pages.invoice
  return pageMetadata({
    lang,
    path: 'invoice',
    title: copy.title,
    description: copy.description,
  })
}

export default async function InvoicePage(props: Props) {
  const lang = await resolve(props)
  const copy = siteCopy[lang]
  const page = copy.pages.invoice
  return (
    <SiteShell lang={lang} alternate={pathFor(other(lang), 'invoice')}>
      <PageHero
        kicker={page.kicker}
        title={page.title}
        description={page.description}
        action={{ label: page.actionLabel || '', href: copy.formLinks.invoice }}
        secondary={{ label: copy.pages.contact.title, href: pathFor(lang, 'contact-us') }}
      />
    </SiteShell>
  )
}
