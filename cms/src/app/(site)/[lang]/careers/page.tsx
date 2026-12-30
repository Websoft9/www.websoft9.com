import { SiteShell } from '@/components/site/SiteShell'
import { PageHero } from '@/components/site/PageHero'
import { FeatureCard } from '@/components/site/Cards'
import { pageMetadata, resolveLocale } from '@/components/site/route-utils'
import { other, pathFor } from '@/data/routes'
import { featuresByKeys, images } from '@/data/site'
import { siteCopy } from '@/data/site-copy'

const cultureKeys = ['reject-996', 'ultimate-efficiency', 'unlimited-leave', 'eliminate-repetitive-work']
const jobKeys = ['hr-sales', 'hr-marketing', 'product-ux-hr', 'engineer', 'hr-business', 'venture-partner']

type Props = { params: Promise<{ lang: string }> }

async function resolve(props: Props) {
  const { lang: code } = await props.params
  return resolveLocale(code)
}

export async function generateMetadata(props: Props) {
  const lang = await resolve(props)
  const copy = siteCopy[lang].pages.careers
  return pageMetadata({
    lang,
    path: 'careers',
    title: copy.title,
    description: copy.description,
  })
}

export default async function CareersPage(props: Props) {
  const lang = await resolve(props)
  const copy = siteCopy[lang]
  const page = copy.pages.careers
  const [culture, jobs, files] = await Promise.all([
    featuresByKeys(lang, cultureKeys),
    featuresByKeys(lang, jobKeys),
    images(lang),
  ])
  return (
    <SiteShell lang={lang} alternate={pathFor(other(lang), 'careers')}>
      <PageHero
        kicker={page.kicker}
        title={page.title}
        description={page.description}
        action={{ label: copy.pages.contact.actionLabel || '', href: pathFor(lang, 'contact-us') }}
      />
      {culture.length > 0 && (
        <section className="site-section">
          <div className="site-container">
            <div className="site-section-head">
              <h2 className="site-title">{copy.sectionLabels.culture}</h2>
            </div>
            <div className="site-grid">
              {culture.map((feature) => (
                <FeatureCard key={feature.id} feature={feature} files={files} lang={lang} />
              ))}
            </div>
          </div>
        </section>
      )}
      {jobs.length > 0 && (
        <section className="site-section site-section-wash">
          <div className="site-container">
            <div className="site-section-head">
              <h2 className="site-title">{copy.sectionLabels.jobs}</h2>
            </div>
            <div className="site-grid">
              {jobs.map((feature) => (
                <FeatureCard key={feature.id} feature={feature} files={files} lang={lang} />
              ))}
            </div>
          </div>
        </section>
      )}
    </SiteShell>
  )
}
