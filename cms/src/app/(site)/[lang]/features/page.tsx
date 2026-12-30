import { SiteShell } from '@/components/site/SiteShell'
import { PageHero } from '@/components/site/PageHero'
import { FeatureCard } from '@/components/site/Cards'
import { pageMetadata, resolveLocale } from '@/components/site/route-utils'
import { other, pathFor } from '@/data/routes'
import { featuresByKeys, images } from '@/data/site'
import { siteCopy } from '@/data/site-copy'
import { Button } from '@websoft9/ui'

const featureKeys = [
  'product-features-catalog',
  'deployment',
  'management',
  'workflow',
  'cloud-native',
  'enterprise-subscription',
  'easy-upgrade',
  'monitor',
  'governed-software-supply-chain',
  'cloud-agnostic',
  'team-and-users',
  'integrate-with-saas-applications',
  'cloud-native-arc-consultant',
]

type Props = { params: Promise<{ lang: string }> }

async function resolve(props: Props) {
  const { lang: code } = await props.params
  return resolveLocale(code)
}

export async function generateMetadata(props: Props) {
  const lang = await resolve(props)
  const copy = siteCopy[lang].pages.features
  return pageMetadata({
    lang,
    path: 'features',
    title: copy.title,
    description: copy.description,
  })
}

export default async function FeaturesPage(props: Props) {
  const lang = await resolve(props)
  const copy = siteCopy[lang]
  const page = copy.pages.features
  const [features, files] = await Promise.all([
    featuresByKeys(lang, featureKeys),
    images(lang),
  ])
  return (
    <SiteShell lang={lang} alternate={pathFor(other(lang), 'features')}>
      <PageHero
        kicker={page.kicker}
        title={page.title}
        description={page.description}
        action={{ label: copy.home.hero.primary.label, href: pathFor(lang, 'apps') }}
      />
      <section className="site-section">
        <div className="site-container">
          {features.length > 0 && (
            <div className="site-grid">
              {features.map((feature) => (
                <FeatureCard key={feature.id} feature={feature} files={files} lang={lang} />
              ))}
            </div>
          )}
        </div>
      </section>
      <section className="site-section-wash">
        <div className="site-container site-cta">
          <div>
            <h2>{copy.home.cta.title}</h2>
            <p>{copy.home.cta.description}</p>
          </div>
          <Button asChild>
            <a href={pathFor(lang, 'demo')}>{copy.pages.demo.actionLabel}</a>
          </Button>
        </div>
      </section>
    </SiteShell>
  )
}
