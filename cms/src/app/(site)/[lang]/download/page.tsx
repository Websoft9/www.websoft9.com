import { SiteShell } from '@/components/site/SiteShell'
import { PageHero } from '@/components/site/PageHero'
import { ResourceCard } from '@/components/site/Cards'
import { pageMetadata, resolveLocale } from '@/components/site/route-utils'
import { other, pathFor } from '@/data/routes'
import { downloads, images, resourceList } from '@/data/site'
import { siteCopy } from '@/data/site-copy'
import { ui } from '@/data/ui'

type Props = { params: Promise<{ lang: string }> }

async function resolve(props: Props) {
  const { lang: code } = await props.params
  return resolveLocale(code)
}

export async function generateMetadata(props: Props) {
  const lang = await resolve(props)
  const copy = siteCopy[lang].pages.download
  return pageMetadata({
    lang,
    path: 'download',
    title: copy.title,
    description: copy.description,
  })
}

export default async function DownloadPage(props: Props) {
  const lang = await resolve(props)
  const copy = siteCopy[lang]
  const page = copy.pages.download
  const [items, resources, files] = await Promise.all([
    downloads(lang),
    resourceList(lang, 'resources', ''),
    images(lang),
  ])
  const kinds = resources?.kinds ?? new Map()
  return (
    <SiteShell lang={lang} alternate={pathFor(other(lang), 'download')}>
      <PageHero kicker={page.kicker} title={page.title} description={page.description} />
      <section className="site-section">
        <div className="site-container">
          {items.length ? (
            <div className="site-grid">
              {items.map((resource) => (
                <ResourceCard
                  key={resource.id}
                  resource={resource}
                  kinds={kinds}
                  files={files}
                  lang={lang}
                />
              ))}
            </div>
          ) : (
            <p>{ui[lang].empty}</p>
          )}
        </div>
      </section>
    </SiteShell>
  )
}
