import { SiteShell } from '@/components/site/SiteShell'
import { PageHero } from '@/components/site/PageHero'
import { FeatureCard } from '@/components/site/Cards'
import { pageMetadata, resolveLocale } from '@/components/site/route-utils'
import { other, pathFor } from '@/data/routes'
import { featuresByKeys, images } from '@/data/site'
import { siteCopy } from '@/data/site-copy'

const keys = ['contact-ticket', 'contact-phone', 'contact-email']

type Props = { params: Promise<{ lang: string }> }

async function resolve(props: Props) {
  const { lang: code } = await props.params
  return resolveLocale(code)
}

export async function generateMetadata(props: Props) {
  const lang = await resolve(props)
  const copy = siteCopy[lang].pages.ticket
  return pageMetadata({
    lang,
    path: 'ticket',
    title: copy.title,
    description: copy.description,
  })
}

export default async function TicketPage(props: Props) {
  const lang = await resolve(props)
  const copy = siteCopy[lang]
  const page = copy.pages.ticket
  const [features, files] = await Promise.all([featuresByKeys(lang, keys), images(lang)])
  return (
    <SiteShell lang={lang} alternate={pathFor(other(lang), 'ticket')}>
      <PageHero
        kicker={page.kicker}
        title={page.title}
        description={page.description}
        action={{ label: page.actionLabel || '', href: copy.formLinks.ticket }}
        secondary={{ label: copy.pages.contact.title, href: pathFor(lang, 'contact-us') }}
      />
      {features.length > 0 && (
        <section className="site-section">
          <div className="site-container">
            <div className="site-grid">
              {features.map((feature) => (
                <FeatureCard key={feature.id} feature={feature} files={files} lang={lang} />
              ))}
            </div>
          </div>
        </section>
      )}
    </SiteShell>
  )
}
