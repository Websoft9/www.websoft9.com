import { Button } from '@websoft9/ui'
import { localLink, pathFor, type Locale } from '@/data/routes'
import type { CertificatesCopy } from '@/data/site-copy'
import { Photo } from '@/components/site/Media'
import styles from './certificates.module.css'

export type CertificateItem = {
  id: number
  title: string
  description?: string | null
  image?: string
}

export type ComplianceFeature = {
  id: number
  title: string
  description?: string | null
}

export function CertificatesView({
  lang,
  copy,
  certificates,
  compliance,
}: {
  lang: Locale
  copy: CertificatesCopy
  certificates: CertificateItem[]
  compliance?: ComplianceFeature | null
}) {
  const actionHref = localLink(lang, copy.action.url) || '#certificates'
  const secondaryHref = localLink(lang, copy.secondary.url)
  const featured = certificates[0]
  return (
    <>
      <section className={styles.hero} data-theme="dark" aria-labelledby="certificates-title">
        <div className={`site-container ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <p className="site-kicker">{copy.kicker}</p>
            <h1 id="certificates-title">{copy.title}</h1>
            <p className={styles.heroLead}>{copy.description}</p>
            <div className="site-hero-actions">
              <Button asChild>
                <a href={actionHref}>{copy.action.label}</a>
              </Button>
              {secondaryHref && (
                <Button asChild variant="outline">
                  <a href={secondaryHref}>{copy.secondary.label}</a>
                </Button>
              )}
            </div>
          </div>
          {featured && (
            <div className={styles.heroFeature} data-theme="light">
              <div className={styles.heroMedia}>
                {featured.image ? (
                  <Photo src={featured.image} alt={featured.title} priority />
                ) : (
                  <span className={styles.mediaFallback} aria-hidden="true">
                    {featured.title.slice(0, 1)}
                  </span>
                )}
              </div>
              <div className={styles.heroFeatureBody}>
                <span className={styles.badge}>{copy.featuredLabel}</span>
                <strong>{featured.title}</strong>
              </div>
            </div>
          )}
        </div>
      </section>

      {certificates.length > 0 && (
        <section
          className={styles.certificates}
          id="certificates"
          aria-labelledby="certificates-list-title"
        >
          <div className="site-container">
            <div className={styles.sectionHead}>
              <h2 className="site-title" id="certificates-list-title">
                {copy.listTitle}
              </h2>
              <p>{copy.listDescription}</p>
            </div>
            <div className={styles.certificateGrid}>
              {certificates.map((certificate) => (
                <article className={styles.certificateCard} data-card="certificate" key={certificate.id}>
                  {certificate.image ? (
                    <a
                      className={styles.certificateMedia}
                      href={certificate.image}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${certificate.title} — ${copy.openImage}`}
                    >
                      <Photo src={certificate.image} alt={certificate.title} />
                    </a>
                  ) : (
                    <div className={styles.certificateMedia}>
                      <span className={styles.mediaFallback} aria-hidden="true">
                        {certificate.title.slice(0, 1)}
                      </span>
                    </div>
                  )}
                  <div className={styles.certificateBody}>
                    <h3>{certificate.title}</h3>
                    {certificate.description && <p>{certificate.description}</p>}
                    {certificate.image && (
                      <a
                        className={styles.openImage}
                        href={certificate.image}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {copy.openImage} →
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {compliance && (
        <section className={styles.compliance} aria-labelledby="certificates-compliance-title">
          <div className={`site-container ${styles.complianceInner}`}>
            <div className={styles.complianceCopy}>
              <h2 className="site-title" id="certificates-compliance-title">
                {compliance.title}
              </h2>
              {compliance.description && <p>{compliance.description}</p>}
            </div>
            <a className={styles.link} href={pathFor(lang, 'features')}>
              {copy.featuresLink} →
            </a>
          </div>
        </section>
      )}

      <section className={styles.cta} data-theme="dark" aria-labelledby="certificates-cta-title">
        <div className={`site-container ${styles.ctaInner}`}>
          <div className={styles.ctaCopy}>
            <h2 id="certificates-cta-title">{copy.ctaTitle}</h2>
            <p>{copy.ctaDescription}</p>
          </div>
          <div className={styles.ctaActions}>
            <Button asChild>
              <a href={localLink(lang, copy.ctaPrimary.url)}>{copy.ctaPrimary.label}</a>
            </Button>
            <Button asChild variant="outline">
              <a href={localLink(lang, copy.ctaSecondary.url)}>{copy.ctaSecondary.label}</a>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
