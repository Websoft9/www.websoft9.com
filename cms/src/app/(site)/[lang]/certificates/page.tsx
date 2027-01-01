import { SiteShell } from '@/components/site/SiteShell'
import { pageMetadata, resolveLocale } from '@/components/site/route-utils'
import { other, pathFor, safeURL } from '@/data/routes'
import { featuresByKeys, images } from '@/data/site'
import { siteCopy } from '@/data/site-copy'
import { CertificatesView, type CertificateItem } from './_components/CertificatesView'

const certificateKeys = ['software-copyright', 'patent-certificate']
const complianceKeys = ['paas-security']

type Props = { params: Promise<{ lang: string }> }

async function resolve(props: Props) {
  const { lang: code } = await props.params
  return resolveLocale(code)
}

export async function generateMetadata(props: Props) {
  const lang = await resolve(props)
  const copy = siteCopy[lang].certificates
  return pageMetadata({
    lang,
    path: 'certificates',
    title: copy.title,
    description: copy.description,
  })
}

export default async function CertificatesPage(props: Props) {
  const lang = await resolve(props)
  const copy = siteCopy[lang].certificates
  const [certificateFeatures, complianceFeatures, files] = await Promise.all([
    featuresByKeys(lang, certificateKeys),
    featuresByKeys(lang, complianceKeys),
    images(lang),
  ])
  const certificates: CertificateItem[] = certificateFeatures.map((feature) => ({
    id: feature.id,
    title: feature.title,
    description: feature.description,
    image: safeURL(files.src(feature.imageUrl)),
  }))
  const compliance = complianceFeatures[0]
    ? {
        id: complianceFeatures[0].id,
        title: complianceFeatures[0].title,
        description: complianceFeatures[0].description,
      }
    : undefined

  return (
    <SiteShell lang={lang} alternate={pathFor(other(lang), 'certificates')}>
      <CertificatesView
        lang={lang}
        copy={copy}
        certificates={certificates}
        compliance={compliance}
      />
    </SiteShell>
  )
}
