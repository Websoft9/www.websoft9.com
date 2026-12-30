import { SiteShell } from '@/components/site/SiteShell'
import { PageHero } from '@/components/site/PageHero'
import { OrganizationCard } from '@/components/site/Cards'
import { pageMetadata, resolveLocale } from '@/components/site/route-utils'
import { other, pathFor } from '@/data/routes'
import { images, partners } from '@/data/site'
import { siteCopy } from '@/data/site-copy'

type Props = { params: Promise<{ lang: string }> }

async function resolve(props: Props) {
  const { lang: code } = await props.params
  return resolveLocale(code)
}

export async function generateMetadata(props: Props) {
  const lang = await resolve(props)
  const copy = siteCopy[lang].pages.partnerList
  return pageMetadata({
    lang,
    path: 'partner-list',
    title: copy.title,
    description: copy.description,
  })
}

export default async function PartnerListPage(props: Props) {
  const lang = await resolve(props)
  const copy = siteCopy[lang]
  const page = copy.pages.partnerList
  const [organizations, files] = await Promise.all([partners(lang), images(lang)])
  return (
    <SiteShell lang={lang} alternate={pathFor(other(lang), 'partner-list')}>
      <PageHero
        kicker={page.kicker}
        title={page.title}
        description={page.description}
        action={{ label: copy.pages.becomePartner.actionLabel || '', href: pathFor(lang, 'become-partner') }}
      />
      <section className="site-section">
        <div className="site-container">
          <div className="site-partner-grid">
            {organizations.map((organization) => (
              <OrganizationCard key={organization.id} organization={organization} files={files} />
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  )
}
