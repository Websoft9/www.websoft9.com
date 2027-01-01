import { SiteShell } from '@/components/site/SiteShell'
import { pageMetadata, resolveLocale } from '@/components/site/route-utils'
import { other, pathFor } from '@/data/routes'
import { siteCopy } from '@/data/site-copy'
import { EventsView } from './_components/EventsView'

type Props = { params: Promise<{ lang: string }> }

async function resolve(props: Props) {
  const { lang: code } = await props.params
  return resolveLocale(code, ['events'])
}

export async function generateMetadata(props: Props) {
  const lang = await resolve(props)
  const copy = siteCopy[lang].events
  return pageMetadata({
    lang,
    path: 'events',
    title: copy.title,
    description: copy.description,
  })
}

export default async function EventsPage(props: Props) {
  const lang = await resolve(props)
  const copy = siteCopy[lang].events
  return (
    <SiteShell lang={lang} alternate={pathFor(other(lang), 'events')}>
      <EventsView copy={copy} recapHref={pathFor(lang, 'news/2017yunxi-shenzhen-xinrui')} />
    </SiteShell>
  )
}
