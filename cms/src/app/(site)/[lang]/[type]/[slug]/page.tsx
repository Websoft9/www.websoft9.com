import { notFound, permanentRedirect } from 'next/navigation'
import { ResourceDetail } from '@/components/site/ResourceDetail'
import { SiteShell } from '@/components/site/SiteShell'
import { pageMetadata, resolveLocale } from '@/components/site/route-utils'
import { other, pathFor } from '@/data/routes'
import { resourceDetail, resourceList } from '@/data/site'

type Props = { params: Promise<{ lang: string; type: string; slug: string }> }

async function resolve(props: Props) {
  const { lang: code, type, slug } = await props.params
  const lang = resolveLocale(code, [type, slug])
  if (type === 'solution')
    permanentRedirect(pathFor(lang, `solutions/${encodeURIComponent(slug)}`))
  if (type === 'app-center') permanentRedirect(pathFor(lang, 'apps'))
  if (!(await resourceList(lang, type, ''))) notFound()
  const detail = await resourceDetail(lang, slug)
  if (!detail) notFound()
  const current = `${encodeURIComponent(type)}/${encodeURIComponent(slug)}`
  if (detail.path !== current) permanentRedirect(pathFor(lang, detail.path))
  return { lang, detail, path: detail.path, alternate: detail.alternate }
}

export async function generateMetadata(props: Props) {
  const { lang, detail } = await resolve(props)
  return pageMetadata({
    lang,
    path: detail.path,
    alternate: detail.alternate,
    title: detail.resource.seoTitle || detail.resource.title,
    description: detail.resource.seoDescription || detail.resource.description,
  })
}

export default async function ResourcePage(props: Props) {
  const { lang, detail, alternate } = await resolve(props)
  return (
    <SiteShell lang={lang} alternate={pathFor(other(lang), alternate)}>
      <ResourceDetail lang={lang} resource={detail.resource} />
    </SiteShell>
  )
}
