import { notFound, permanentRedirect } from 'next/navigation'
import { SiteShell } from '@/components/site/SiteShell'
import { PageHero } from '@/components/site/PageHero'
import { Markdown } from '@/components/site/Markdown'
import { pageMetadata, resolveLocale } from '@/components/site/route-utils'
import { other, pathFor } from '@/data/routes'
import { services } from '@/data/site'
import { siteCopy } from '@/data/site-copy'
import { ui } from '@/data/ui'

type Props = { params: Promise<{ lang: string; key: string }> }

async function resolve(props: Props) {
  const { lang: code, key } = await props.params
  const lang = resolveLocale(code, ['demand', key])
  const list = await services(lang)
  const service = list.find((item) => item.key === key)
  if (!service) {
    const otherList = await services(other(lang))
    const old = [...list, ...otherList].find((item) => item.title === key)
    if (old) permanentRedirect(pathFor(lang, `demand/${encodeURIComponent(old.key)}`))
    notFound()
  }
  return { lang, service, path: `demand/${encodeURIComponent(service.key)}` }
}

export async function generateMetadata(props: Props) {
  const { lang, service } = await resolve(props)
  const copy = siteCopy[lang].pages.demand
  return pageMetadata({
    lang,
    path: `demand/${encodeURIComponent(service.key)}`,
    title: `${ui[lang].request} · ${service.title}`,
    description: service.summary || copy.description,
  })
}

export default async function DemandDetailPage(props: Props) {
  const { lang, service, path } = await resolve(props)
  const copy = siteCopy[lang].pages.demand
  const links = siteCopy[lang].formLinks
  const t = ui[lang]
  return (
    <SiteShell lang={lang} alternate={pathFor(other(lang), path)}>
      <PageHero
        kicker={t.request}
        title={`${t.request} · ${service.title}`}
        description={service.summary || copy.description}
        action={{ label: copy.actionLabel || t.request, href: links.demand }}
        secondary={{ label: service.title, href: pathFor(lang, `services/${service.key}`) }}
      />
      <section className="site-section">
        <div className="site-container site-article">
          <Markdown text={service.overview} lang={lang} />
          {service.buyRemark && (
            <div className="site-block">
              <h2>{t.notes}</h2>
              <Markdown text={service.buyRemark} lang={lang} />
            </div>
          )}
        </div>
      </section>
    </SiteShell>
  )
}
