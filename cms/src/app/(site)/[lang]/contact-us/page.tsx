import { SiteShell } from '@/components/site/SiteShell'
import { PageHero } from '@/components/site/PageHero'
import { FeatureCard } from '@/components/site/Cards'
import { pageMetadata, resolveLocale } from '@/components/site/route-utils'
import { other, pathFor } from '@/data/routes'
import { featuresByKeys, images } from '@/data/site'
import { siteCopy } from '@/data/site-copy'

const channelKeys = [
  'contact-phone',
  'contact-email',
  'contact-ticket',
  'livechat-wechat',
  'contact-manager',
  'wechat-woa',
]
const officeKeys = ['address-changsha', 'address-usa', 'address-remote']

type Props = { params: Promise<{ lang: string }> }

async function resolve(props: Props) {
  const { lang: code } = await props.params
  return resolveLocale(code)
}

export async function generateMetadata(props: Props) {
  const lang = await resolve(props)
  const copy = siteCopy[lang].pages.contact
  return pageMetadata({
    lang,
    path: 'contact-us',
    title: copy.title,
    description: copy.description,
  })
}

export default async function ContactPage(props: Props) {
  const lang = await resolve(props)
  const copy = siteCopy[lang]
  const page = copy.pages.contact
  const [channels, offices, files] = await Promise.all([
    featuresByKeys(lang, channelKeys),
    featuresByKeys(lang, officeKeys),
    images(lang),
  ])
  return (
    <SiteShell lang={lang} alternate={pathFor(other(lang), 'contact-us')}>
      <PageHero
        kicker={page.kicker}
        title={page.title}
        description={page.description}
        action={{ label: page.actionLabel || '', href: copy.formLinks.ticket }}
        secondary={{ label: copy.pages.partnerList.title, href: pathFor(lang, 'partner-list') }}
      />
      {channels.length > 0 && (
        <section className="site-section">
          <div className="site-container">
            <div className="site-section-head">
              <h2 className="site-title">{copy.sectionLabels.contactChannels}</h2>
            </div>
            <div className="site-grid">
              {channels.map((feature) => (
                <FeatureCard key={feature.id} feature={feature} files={files} lang={lang} />
              ))}
            </div>
          </div>
        </section>
      )}
      {offices.length > 0 && (
        <section className="site-section site-section-wash">
          <div className="site-container">
            <div className="site-section-head">
              <h2 className="site-title">{copy.sectionLabels.offices}</h2>
            </div>
            <div className="site-grid">
              {offices.map((feature) => (
                <FeatureCard key={feature.id} feature={feature} files={files} lang={lang} />
              ))}
            </div>
          </div>
        </section>
      )}
    </SiteShell>
  )
}
