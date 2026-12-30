import { SiteShell } from '@/components/site/SiteShell'
import { PageHero } from '@/components/site/PageHero'
import { FeatureCard } from '@/components/site/Cards'
import { pageMetadata, resolveLocale } from '@/components/site/route-utils'
import { other, pathFor } from '@/data/routes'
import { featuresByKeys, images } from '@/data/site'
import { siteCopy } from '@/data/site-copy'

const keys = ['one-hour-full-trial', 'trial-on-cloud']

type Props = { params: Promise<{ lang: string }> }

async function resolve(props: Props) {
  const { lang: code } = await props.params
  return resolveLocale(code)
}

export async function generateMetadata(props: Props) {
  const lang = await resolve(props)
  const copy = siteCopy[lang].pages.trialRequest
  return pageMetadata({
    lang,
    path: 'trialrequest',
    title: copy.title,
    description: copy.description,
  })
}

export default async function TrialRequestPage(props: Props) {
  const lang = await resolve(props)
  const copy = siteCopy[lang]
  const page = copy.pages.trialRequest
  const [features, files] = await Promise.all([featuresByKeys(lang, keys), images(lang)])
  return (
    <SiteShell lang={lang} alternate={pathFor(other(lang), 'trialrequest')}>
      <PageHero
        kicker={page.kicker}
        title={page.title}
        description={page.description}
        action={{ label: page.actionLabel || '', href: copy.formLinks.trial }}
        secondary={{ label: copy.pages.demo.title, href: pathFor(lang, 'demo') }}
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
