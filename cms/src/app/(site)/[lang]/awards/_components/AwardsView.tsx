import { Button } from '@websoft9/ui'
import { localLink, type Locale } from '@/data/routes'
import type { AwardsCopy } from '@/data/site-copy'
import { Photo } from '@/components/site/Media'
import styles from './awards.module.css'

export type AwardItem = {
  id: number
  title: string
  description?: string | null
  image?: string
}

export function AwardsView({
  lang,
  copy,
  awards,
  qualifications,
}: {
  lang: Locale
  copy: AwardsCopy
  awards: AwardItem[]
  qualifications: AwardItem[]
}) {
  const actionHref = localLink(lang, copy.action.url) || '#awards'
  const secondaryHref = localLink(lang, copy.secondary.url)
  const featured = awards[0]
  return (
    <>
      <section className={styles.hero} data-theme="dark" aria-labelledby="awards-title">
        <div className={`site-container ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <p className="site-kicker">{copy.kicker}</p>
            <h1 id="awards-title">{copy.title}</h1>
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
                {featured.description && <span>{featured.description}</span>}
              </div>
            </div>
          )}
        </div>
      </section>

      {awards.length > 0 && (
        <section className={styles.awards} id="awards" aria-labelledby="awards-list-title">
          <div className="site-container">
            <div className={styles.sectionHead}>
              <h2 className="site-title" id="awards-list-title">
                {copy.awardsTitle}
              </h2>
              <p>{copy.awardsDescription}</p>
            </div>
            <div className={styles.awardGrid}>
              {awards.map((award) => (
                <AwardCard
                  key={award.id}
                  item={award}
                  badge={copy.awardBadge}
                  imageLink
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {qualifications.length > 0 && (
        <section
          className={styles.qualifications}
          id="qualifications"
          aria-labelledby="qualifications-title"
        >
          <div className="site-container">
            <div className={styles.sectionHead}>
              <h2 className="site-title" id="qualifications-title">
                {copy.qualificationsTitle}
              </h2>
              <p>{copy.qualificationsDescription}</p>
            </div>
            <div className={`${styles.awardGrid} ${styles.qualificationGrid}`}>
              {qualifications.map((item) => (
                <AwardCard
                  key={item.id}
                  item={item}
                  badge={copy.qualificationBadge}
                  imageLink
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className={styles.cta} data-theme="dark" aria-labelledby="awards-cta-title">
        <div className={`site-container ${styles.ctaInner}`}>
          <div className={styles.ctaCopy}>
            <h2 id="awards-cta-title">{copy.ctaTitle}</h2>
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

function AwardCard({
  item,
  badge,
  imageLink,
}: {
  item: AwardItem
  badge: string
  imageLink?: boolean
}) {
  const media = item.image ? (
    <Photo src={item.image} alt={item.title} />
  ) : (
    <span className={styles.mediaFallback} aria-hidden="true">
      {item.title.slice(0, 1)}
    </span>
  )
  return (
    <article className={styles.awardCard} data-card="award">
      {imageLink && item.image ? (
        <a
          className={styles.awardMedia}
          href={item.image}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.title}
        >
          {media}
        </a>
      ) : (
        <div className={styles.awardMedia}>{media}</div>
      )}
      <div className={styles.awardBody}>
        <span className={styles.badge}>{badge}</span>
        <h3>{item.title}</h3>
        {item.description && <p>{item.description}</p>}
      </div>
    </article>
  )
}
