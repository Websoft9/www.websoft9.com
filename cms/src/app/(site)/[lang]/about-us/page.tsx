import { SiteShell } from '@/components/site/SiteShell'
import { pageMetadata, resolveLocale } from '@/components/site/route-utils'
import { other, pathFor } from '@/data/routes'
import { featuresByKeys, images } from '@/data/site'
import { siteCopy } from '@/data/site-copy'
import { AboutView } from './_components/AboutView'

const honorKeys = [
  'alibaba-cloud-technology-excellence-award',
  'huawei-cloud-excellent-image-provider',
  'alibaba-cloud-yunhe-application-award',
]

type Props = { params: Promise<{ lang: string }> }

async function resolve(props: Props) {
  const { lang: code } = await props.params
  return resolveLocale(code)
}

export async function generateMetadata(props: Props) {
  const lang = await resolve(props)
  const copy = siteCopy[lang].about
  return pageMetadata({
    lang,
    path: 'about-us',
    title: copy.seoTitle,
    description: copy.description,
  })
}

export default async function AboutPage(props: Props) {
  const lang = await resolve(props)
  const copy = siteCopy[lang].about
  const [photos, awards, files] = await Promise.all([
    featuresByKeys(lang, ['office-pic001']),
    featuresByKeys(lang, honorKeys),
    images(lang),
  ])
  return (
    <SiteShell lang={lang} alternate={pathFor(other(lang), 'about-us')}>
      <AboutView
        lang={lang}
        copy={copy}
        office={files.src(photos[0]?.imageUrl)}
        awards={awards.map((item) => ({
          key: item.key,
          title: item.title,
          image: files.src(item.imageUrl),
        }))}
      />
    </SiteShell>
  )
}
