import { SiteShell } from '@/components/site/SiteShell'
import { pageMetadata, resolveLocale } from '@/components/site/route-utils'
import { other, pathFor, safeURL } from '@/data/routes'
import { featuresByKeys, images } from '@/data/site'
import { siteCopy } from '@/data/site-copy'
import { AwardsView, type AwardItem } from './_components/AwardsView'

const awardKeys = [
  'alibaba-cloud-technology-excellence-award',
  'huawei-cloud-excellent-image-provider',
  'alibaba-cloud-yunhe-application-award',
]
const qualificationKeys = ['software-copyright', 'patent-certificate']

type Props = { params: Promise<{ lang: string }> }

async function resolve(props: Props) {
  const { lang: code } = await props.params
  return resolveLocale(code)
}

export async function generateMetadata(props: Props) {
  const lang = await resolve(props)
  const copy = siteCopy[lang].awards
  return pageMetadata({
    lang,
    path: 'awards',
    title: copy.title,
    description: copy.description,
  })
}

export default async function AwardsPage(props: Props) {
  const lang = await resolve(props)
  const copy = siteCopy[lang].awards
  const [awardFeatures, qualificationFeatures, files] = await Promise.all([
    featuresByKeys(lang, awardKeys),
    featuresByKeys(lang, qualificationKeys),
    images(lang),
  ])
  const toItem = (feature: (typeof awardFeatures)[number]): AwardItem => ({
    id: feature.id,
    title: feature.title,
    description: feature.description,
    image: safeURL(files.src(feature.imageUrl)),
  })

  return (
    <SiteShell lang={lang} alternate={pathFor(other(lang), 'awards')}>
      <AwardsView
        lang={lang}
        copy={copy}
        awards={awardFeatures.map(toItem)}
        qualifications={qualificationFeatures.map(toItem)}
      />
    </SiteShell>
  )
}
