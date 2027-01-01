import { SiteShell } from '@/components/site/SiteShell'
import { pageMetadata, resolveLocale } from '@/components/site/route-utils'
import { other, pathFor, safeURL } from '@/data/routes'
import {
  articlePath,
  customerOrganizations,
  customerStories,
  idOf,
  images,
} from '@/data/site'
import { siteCopy } from '@/data/site-copy'
import { CaseView, type CaseStoryItem } from './_components/CaseView'

type Props = { params: Promise<{ lang: string }> }

async function resolve(props: Props) {
  const { lang: code } = await props.params
  return resolveLocale(code)
}

export async function generateMetadata(props: Props) {
  const lang = await resolve(props)
  const copy = siteCopy[lang].successStories
  return pageMetadata({
    lang,
    path: 'case',
    title: copy.kicker,
    description: copy.description,
  })
}

export default async function CasePage(props: Props) {
  const lang = await resolve(props)
  const copy = siteCopy[lang].successStories
  const [storyData, organizationRows, files] = await Promise.all([
    customerStories(lang),
    customerOrganizations(lang),
    images(lang),
  ])
  const organizationMap = new Map(
    organizationRows.map((organization) => [organization.id, organization]),
  )
  const stories: CaseStoryItem[] = storyData.stories.map((story) => {
    const customerId = story.customers
      ?.map((item) => idOf(item))
      .find((id) => organizationMap.has(id))
    const organization = customerId ? organizationMap.get(customerId) : undefined
    return {
      id: story.id,
      title: story.title,
      description: story.subTitle || story.description,
      image: safeURL(files.src(story.imageUrl)),
      href: pathFor(lang, articlePath(story, storyData.kinds)),
      publishedAt: story.publishedAt,
      customer: organization
        ? {
            title: organization.title,
            logo: safeURL(files.logo(idOf(organization.logo))),
          }
        : undefined,
    }
  })

  return (
    <SiteShell lang={lang} alternate={pathFor(other(lang), 'case')}>
      <CaseView lang={lang} copy={copy} stories={stories} />
    </SiteShell>
  )
}
