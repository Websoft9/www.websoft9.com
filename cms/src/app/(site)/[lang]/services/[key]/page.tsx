import { notFound, permanentRedirect } from 'next/navigation'
import { SiteShell } from '@/components/site/SiteShell'
import { ServiceDetail } from '@/components/site/ServiceDetail'
import { pageMetadata, resolveLocale } from '@/components/site/route-utils'
import { other, pathFor } from '@/data/routes'
import { services } from '@/data/site'

type Props = { params: Promise<{ lang: string; key: string }> }

async function resolve(props: Props) {
  const { lang: code, key } = await props.params
  const lang = resolveLocale(code, ['services', key])
  const list = await services(lang)
  const service = list.find((item) => item.key === key)
  if (!service) {
    const otherList = await services(other(lang))
    const old = [...list, ...otherList].find((item) => item.title === key)
    if (old) permanentRedirect(pathFor(lang, `services/${encodeURIComponent(old.key)}`))
    notFound()
  }
  return { lang, service, path: `services/${encodeURIComponent(service.key)}` }
}

export async function generateMetadata(props: Props) {
  const { lang, service, path } = await resolve(props)
  return pageMetadata({
    lang,
    path,
    title: service.seoTitle || service.title,
    description: service.seoDescription || service.summary,
  })
}

export default async function ServicePage(props: Props) {
  const { lang, service, path } = await resolve(props)
  return (
    <SiteShell lang={lang} alternate={pathFor(other(lang), path)}>
      <ServiceDetail lang={lang} service={service} />
    </SiteShell>
  )
}
