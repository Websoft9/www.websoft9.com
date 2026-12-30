import { SiteShell } from '@/components/site/SiteShell'
import { PageHero } from '@/components/site/PageHero'
import { FeatureCard } from '@/components/site/Cards'
import { pageMetadata, resolveLocale } from '@/components/site/route-utils'
import { other, pathFor } from '@/data/routes'
import { featuresByKeys, images } from '@/data/site'
import { siteCopy } from '@/data/site-copy'
import { ui } from '@/data/ui'

const keys = ['partner-isv', 'alliance-partner', 'channel-partner', 'lead-sharing']

type Props = { params: Promise<{ lang: string }> }

async function resolve(props: Props) {
  const { lang: code } = await props.params
  return resolveLocale(code)
}

export async function generateMetadata(props: Props) {
  const lang = await resolve(props)
  const copy = siteCopy[lang].pages.becomePartner
  return pageMetadata({
    lang,
    path: 'become-partner',
    title: copy.title,
    description: copy.description,
  })
}

export default async function BecomePartnerPage(props: Props) {
  const lang = await resolve(props)
  const copy = siteCopy[lang]
  const page = copy.pages.becomePartner
  const [features, files] = await Promise.all([featuresByKeys(lang, keys), images(lang)])
  return (
    <SiteShell lang={lang} alternate={pathFor(other(lang), 'become-partner')}>
      <PageHero
        kicker={page.kicker}
        title={page.title}
        description={page.description}
        action={{ label: page.actionLabel || '', href: copy.formLinks.partner }}
        secondary={{ label: copy.pages.partnerList.title, href: pathFor(lang, 'partner-list') }}
      />
      <section className="site-section">
        <div className="site-container">
          <div className="site-grid">
            {features.map((feature) => (
              <FeatureCard key={feature.id} feature={feature} files={files} lang={lang} />
            ))}
          </div>
          <div className="site-cta">
            <div>
              <h2>{ui[lang].contact}</h2>
              <p>{page.description}</p>
            </div>
            <a className="site-link" href={pathFor(lang, 'contact-us')}>
              {ui[lang].contact} →
            </a>
          </div>
        </div>
      </section>
    </SiteShell>
  )
}
