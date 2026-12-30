import { SiteShell } from '@/components/site/SiteShell'
import { PageHero } from '@/components/site/PageHero'
import { ServiceCard } from '@/components/site/Cards'
import { pageMetadata, resolveLocale } from '@/components/site/route-utils'
import { other, pathFor } from '@/data/routes'
import { images, services } from '@/data/site'
import { siteCopy } from '@/data/site-copy'

type Props = { params: Promise<{ lang: string }> }

async function resolve(props: Props) {
  const { lang: code } = await props.params
  return resolveLocale(code)
}

export async function generateMetadata(props: Props) {
  const lang = await resolve(props)
  const copy = siteCopy[lang].pages.demand
  return pageMetadata({
    lang,
    path: 'demand',
    title: copy.title,
    description: copy.description,
  })
}

export default async function DemandPage(props: Props) {
  const lang = await resolve(props)
  const copy = siteCopy[lang].pages.demand
  const links = siteCopy[lang].formLinks
  const [list, files] = await Promise.all([services(lang), images(lang)])
  return (
    <SiteShell lang={lang} alternate={pathFor(other(lang), 'demand')}>
      <PageHero
        kicker={copy.kicker}
        title={copy.title}
        description={copy.description}
        action={{ label: copy.actionLabel || '', href: links.demand }}
      />
      <section className="site-section">
        <div className="site-container">
          <div className="site-grid">
            {list.map((service) => (
              <ServiceCard key={service.id} service={service} files={files} lang={lang} />
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  )
}
