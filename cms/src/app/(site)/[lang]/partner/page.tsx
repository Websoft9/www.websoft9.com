import { SiteShell } from '@/components/site/SiteShell'
import { PageHero } from '@/components/site/PageHero'
import { FeatureCard, OrganizationCard } from '@/components/site/Cards'
import { pageMetadata, resolveLocale } from '@/components/site/route-utils'
import { other, pathFor } from '@/data/routes'
import { featuresByKeys, images, partners } from '@/data/site'
import { siteCopy } from '@/data/site-copy'

const partnerTypeKeys = ['partner-isv', 'alliance-partner', 'channel-partner']

type Props = { params: Promise<{ lang: string }> }

async function resolve(props: Props) {
  const { lang: code } = await props.params
  return resolveLocale(code)
}

export async function generateMetadata(props: Props) {
  const lang = await resolve(props)
  const copy = siteCopy[lang].pages.partner
  return pageMetadata({
    lang,
    path: 'partner',
    title: copy.title,
    description: copy.description,
  })
}

export default async function PartnerPage(props: Props) {
  const lang = await resolve(props)
  const copy = siteCopy[lang]
  const page = copy.pages.partner
  const [types, organizations, files] = await Promise.all([
    featuresByKeys(lang, partnerTypeKeys),
    partners(lang),
    images(lang),
  ])
  return (
    <SiteShell lang={lang} alternate={pathFor(other(lang), 'partner')}>
      <PageHero
        kicker={page.kicker}
        title={page.title}
        description={page.description}
        action={
          page.actionLabel && page.actionUrl
            ? { label: page.actionLabel, href: pathFor(lang, page.actionUrl) }
            : undefined
        }
      />
      <section className="site-section">
        <div className="site-container">
          <div className="site-section-head">
            <h2 className="site-title">{copy.sectionLabels.partnerTypes}</h2>
          </div>
          <div className="site-grid">
            {types.map((feature) => (
              <FeatureCard key={feature.id} feature={feature} files={files} lang={lang} />
            ))}
          </div>
        </div>
      </section>
      {organizations.length > 0 && (
        <section className="site-section site-section-wash">
          <div className="site-container">
            <div className="site-section-head">
              <h2 className="site-title">{copy.pages.partnerList.title}</h2>
              <p>{copy.pages.partnerList.description}</p>
            </div>
            <div className="site-partner-grid">
              {organizations.slice(0, 18).map((organization) => (
                <OrganizationCard
                  key={organization.id}
                  organization={organization}
                  files={files}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </SiteShell>
  )
}
