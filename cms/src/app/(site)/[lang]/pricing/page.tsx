import { SiteShell } from '@/components/site/SiteShell'
import { PageHero } from '@/components/site/PageHero'
import { FeatureCard } from '@/components/site/Cards'
import { pageMetadata, resolveLocale } from '@/components/site/route-utils'
import { other, pathFor } from '@/data/routes'
import { featuresByKeys, images } from '@/data/site'
import { pricingFaqKeys, siteCopy } from '@/data/site-copy'
import { ui } from '@/data/ui'
import { Button } from '@websoft9/ui'

type Props = { params: Promise<{ lang: string }> }

async function resolve(props: Props) {
  const { lang: code } = await props.params
  return resolveLocale(code)
}

export async function generateMetadata(props: Props) {
  const lang = await resolve(props)
  const copy = siteCopy[lang].pages.pricing
  return pageMetadata({
    lang,
    path: 'pricing',
    title: copy.title,
    description: copy.description,
  })
}

export default async function PricingPage(props: Props) {
  const lang = await resolve(props)
  const copy = siteCopy[lang]
  const page = copy.pages.pricing
  const t = ui[lang]
  const keys = copy.pricingPlans.flatMap((plan) => plan.featureKeys)
  const [features, faqs, files] = await Promise.all([
    featuresByKeys(lang, keys),
    featuresByKeys(lang, pricingFaqKeys),
    images(lang),
  ])
  const featureMap = new Map(features.map((feature) => [feature.key, feature]))
  return (
    <SiteShell lang={lang} alternate={pathFor(other(lang), 'pricing')}>
      <PageHero
        kicker={page.kicker}
        title={page.title}
        description={page.description}
      />
      <section className="site-section">
        <div className="site-container">
          <div className="site-section-head">
            <p>{copy.sectionLabels.planHint}</p>
          </div>
          <div className="site-plan-grid">
            {copy.pricingPlans.map((plan) => (
              <article className="site-plan" key={plan.key}>
                <h2>{plan.name}</h2>
                <div className="site-plan-price">
                  {plan.monthly}
                  <small> {t.monthly}</small>
                </div>
                <p className="site-card-meta">
                  {t.yearly} · {plan.yearly}
                </p>
                <ul>
                  {plan.featureKeys.map((key) => {
                    const feature = featureMap.get(key)
                    if (!feature?.title) return null
                    return <li key={key}>{feature.title}</li>
                  })}
                </ul>
                <Button asChild>
                  <a href={pathFor(lang, 'demo')}>{plan.actionLabel}</a>
                </Button>
              </article>
            ))}
          </div>
        </div>
      </section>
      {faqs.length > 0 && (
        <section className="site-section site-section-wash">
          <div className="site-container">
            <div className="site-section-head">
              <h2 className="site-title">{copy.sectionLabels.pricingFaq}</h2>
            </div>
            <div className="site-faq-stack">
              {faqs.map((feature) => (
                <FeatureCard
                  key={feature.id}
                  feature={feature}
                  files={files}
                  lang={lang}
                  faq
                />
              ))}
            </div>
          </div>
        </section>
      )}
      <section className="site-section-wash">
        <div className="site-container site-cta">
          <div>
            <h2>{copy.home.cta.title}</h2>
            <p>{copy.home.cta.description}</p>
          </div>
          <Button asChild>
            <a href={pathFor(lang, copy.home.cta.primary.url)}>
              {copy.home.cta.primary.label}
            </a>
          </Button>
        </div>
      </section>
    </SiteShell>
  )
}
