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
  const copy = siteCopy[lang].pages.services
  return pageMetadata({
    lang,
    path: 'services',
    title: copy.title,
    description: copy.description,
  })
}

export default async function ServicesPage(props: Props) {
  const lang = await resolve(props)
  const copy = siteCopy[lang].pages.services
  const [list, files] = await Promise.all([services(lang), images(lang)])
  return (
    <SiteShell lang={lang} alternate={pathFor(other(lang), 'services')}>
      <PageHero
        kicker={copy.kicker}
        title={copy.title}
        description={copy.description}
        action={
          copy.actionLabel && copy.actionUrl
            ? { label: copy.actionLabel, href: pathFor(lang, copy.actionUrl) }
            : undefined
        }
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
