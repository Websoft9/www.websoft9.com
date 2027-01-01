import { SiteShell } from '@/components/site/SiteShell'
import { pageMetadata, resolveLocale } from '@/components/site/route-utils'
import { other, pathFor, safeURL } from '@/data/routes'
import {
  articlePath,
  customerOrganizations,
  customerStories,
  featuresByKeys,
  idOf,
  images,
} from '@/data/site'
import { siteCopy } from '@/data/site-copy'
import {
  CustomersView,
  type CustomerOrganization,
  type CustomerStat,
  type CustomerStory,
} from './_components/CustomersView'

const statKeys = ['customer-number', 'cloudplatform-partner', 'customer-satisfaction', 'global-coverage']

type Props = { params: Promise<{ lang: string }> }

async function resolve(props: Props) {
  const { lang: code } = await props.params
  return resolveLocale(code)
}

export async function generateMetadata(props: Props) {
  const lang = await resolve(props)
  const copy = siteCopy[lang].customers
  return pageMetadata({
    lang,
    path: 'customers',
    title: copy.title,
    description: copy.description,
  })
}

export default async function CustomersPage(props: Props) {
  const lang = await resolve(props)
  const copy = siteCopy[lang].customers
  const [statFeatures, storyData, organizationRows, files] = await Promise.all([
    featuresByKeys(lang, statKeys),
    customerStories(lang),
    customerOrganizations(lang),
    images(lang),
  ])

  const organizationMap = new Map(
    organizationRows.map((organization) => [organization.id, organization]),
  )
  const organizations: CustomerOrganization[] = organizationRows.map((organization) => ({
    id: organization.id,
    title: organization.title,
    description: organization.description,
    websiteUrl: organization.websiteUrl,
    logo: safeURL(files.logo(idOf(organization.logo))),
  }))
  const stories: CustomerStory[] = storyData.stories.map((story) => {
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
  const stats: CustomerStat[] = statFeatures.map((feature) => ({
    id: feature.id,
    value: feature.description || '',
    title: feature.title,
    subtitle: feature.subtitle,
  }))

  return (
    <SiteShell lang={lang} alternate={pathFor(other(lang), 'customers')}>
      <CustomersView
        lang={lang}
        copy={copy}
        stats={stats}
        stories={stories}
        organizations={organizations}
      />
    </SiteShell>
  )
}
