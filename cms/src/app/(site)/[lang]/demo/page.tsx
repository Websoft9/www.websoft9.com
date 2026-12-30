import { SiteShell } from '@/components/site/SiteShell'
import { PageHero } from '@/components/site/PageHero'
import { FeatureCard } from '@/components/site/Cards'
import { pageMetadata, resolveLocale } from '@/components/site/route-utils'
import { other, pathFor } from '@/data/routes'
import { featuresByKeys, images } from '@/data/site'
import { siteCopy } from '@/data/site-copy'

const keys = ['live-preview', 'trial-on-cloud', 'one-hour-full-trial']

type Props = { params: Promise<{ lang: string }> }

async function resolve(props: Props) {
  const { lang: code } = await props.params
  return resolveLocale(code)
}

export async function generateMetadata(props: Props) {
  const lang = await resolve(props)
  const copy = siteCopy[lang].pages.demo
  return pageMetadata({
    lang,
    path: 'demo',
    title: copy.title,
    description: copy.description,
  })
}

export default async function DemoPage(props: Props) {
  const lang = await resolve(props)
  const copy = siteCopy[lang]
  const page = copy.pages.demo
  const [features, files] = await Promise.all([featuresByKeys(lang, keys), images(lang)])
  return (
    <SiteShell lang={lang} alternate={pathFor(other(lang), 'demo')}>
      <PageHero
        kicker={page.kicker}
        title={page.title}
        description={page.description}
        action={{ label: page.actionLabel || '', href: pathFor(lang, page.actionUrl || 'trialrequest') }}
        secondary={{ label: 'GitHub', href: 'https://github.com/Websoft9/websoft9' }}
      />
      <section className="site-section">
        <div className="site-container">
          <div className="site-grid">
            {features.map((feature) => (
              <FeatureCard key={feature.id} feature={feature} files={files} lang={lang} />
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  )
}
