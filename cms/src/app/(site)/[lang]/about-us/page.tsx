import { SiteShell } from '@/components/site/SiteShell'
import { PageHero } from '@/components/site/PageHero'
import { FeatureCard } from '@/components/site/Cards'
import { Markdown } from '@/components/site/Markdown'
import { pageMetadata, resolveLocale } from '@/components/site/route-utils'
import { other, pathFor } from '@/data/routes'
import { featuresByKeys, images } from '@/data/site'
import { siteCopy } from '@/data/site-copy'

const valueKeys = ['mission-vision', 'company-values']
const statKeys = ['customer-number', 'cloudplatform-partner', 'customer-satisfaction', 'global-coverage']
const milestoneKeys = [
  'business-start',
  'open-source-image-on-cloud-platform',
  'cloud-native-appstore',
  'for-future',
]
const honorKeys = [
  'alibaba-cloud-technology-excellence-award',
  'huawei-cloud-excellent-image-provider',
  'alibaba-cloud-yunhe-application-award',
]

type Props = { params: Promise<{ lang: string }> }

async function resolve(props: Props) {
  const { lang: code } = await props.params
  return resolveLocale(code)
}

export async function generateMetadata(props: Props) {
  const lang = await resolve(props)
  const copy = siteCopy[lang].pages.about
  return pageMetadata({
    lang,
    path: 'about-us',
    title: copy.title,
    description: copy.description,
  })
}

export default async function AboutPage(props: Props) {
  const lang = await resolve(props)
  const copy = siteCopy[lang]
  const page = copy.pages.about
  const [profileRows, valueRows, statRows, milestoneRows, honorRows, files] = await Promise.all([
    featuresByKeys(lang, ['company-profile']),
    featuresByKeys(lang, valueKeys),
    featuresByKeys(lang, statKeys),
    featuresByKeys(lang, milestoneKeys),
    featuresByKeys(lang, honorKeys),
    images(lang),
  ])
  const profile = profileRows[0]
  return (
    <SiteShell lang={lang} alternate={pathFor(other(lang), 'about-us')}>
      <PageHero kicker={page.kicker} title={page.title} description={page.description} />
      {profile && (
        <section className="site-section">
          <div className="site-container site-article">
            <h2 className="site-title">{copy.sectionLabels.profile}</h2>
            <Markdown text={profile.description || profile.subtitle || undefined} lang={lang} />
          </div>
        </section>
      )}
      {statRows.length > 0 && (
        <section className="site-section site-section-wash">
          <div className="site-container">
            <div className="site-section-head">
              <h2 className="site-title">{copy.sectionLabels.stats}</h2>
            </div>
            <div className="site-stat-grid">
              {statRows.map((feature) => (
                <div className="site-stat" key={feature.id}>
                  <strong>{feature.description}</strong>
                  <span>{feature.title}</span>
                  {feature.subtitle && <span>{feature.subtitle}</span>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
      {valueRows.length > 0 && (
        <section className="site-section">
          <div className="site-container">
            <div className="site-section-head">
              <h2 className="site-title">{copy.sectionLabels.values}</h2>
            </div>
            <div className="site-grid">
              {valueRows.map((feature) => (
                <FeatureCard key={feature.id} feature={feature} files={files} lang={lang} />
              ))}
            </div>
          </div>
        </section>
      )}
      {milestoneRows.length > 0 && (
        <section className="site-section site-section-wash">
          <div className="site-container">
            <div className="site-section-head">
              <h2 className="site-title">{copy.sectionLabels.milestones}</h2>
            </div>
            <div className="site-steps">
              {milestoneRows.map((feature) => (
                <div className="site-step" key={feature.id}>
                  <span className="site-step-number">{feature.subtitle}</span>
                  <div>
                    <h3>{feature.title}</h3>
                    {feature.description && (
                      <Markdown text={feature.description} lang={lang} />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
      {honorRows.length > 0 && (
        <section className="site-section">
          <div className="site-container">
            <div className="site-grid">
              {honorRows.map((feature) => (
                <FeatureCard key={feature.id} feature={feature} files={files} lang={lang} />
              ))}
            </div>
          </div>
        </section>
      )}
    </SiteShell>
  )
}
