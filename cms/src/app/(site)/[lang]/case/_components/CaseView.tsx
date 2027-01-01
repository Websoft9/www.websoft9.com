import { Button } from '@websoft9/ui'
import { localLink, type Locale } from '@/data/routes'
import type { SuccessStoriesCopy } from '@/data/site-copy'
import { Photo } from '@/components/site/Media'
import styles from './case.module.css'

export type CaseStoryItem = {
  id: number
  title: string
  description?: string | null
  image?: string
  href: string
  publishedAt?: string | null
  customer?: {
    title: string
    logo?: string
  }
}

export function CaseView({
  lang,
  copy,
  stories,
}: {
  lang: Locale
  copy: SuccessStoriesCopy
  stories: CaseStoryItem[]
}) {
  const dateLabel = (value?: string | null) =>
    value
      ? new Date(value).toLocaleDateString(lang, {
          timeZone: 'UTC',
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        })
      : ''
  return (
    <>
      <section className={styles.hero} data-theme="dark" aria-labelledby="case-title">
        <div className={`site-container ${styles.heroInner}`}>
          <p className="site-kicker">{copy.kicker}</p>
          <h1 id="case-title">{copy.title}</h1>
          <p className={styles.heroLead}>{copy.description}</p>
        </div>
      </section>

      <section className={styles.stories} id="stories" aria-labelledby="case-list-title">
        <div className="site-container">
          <div className={styles.sectionHead}>
            <h2 className="site-title" id="case-list-title">
              {copy.listTitle}
            </h2>
            <p>{copy.listDescription}</p>
          </div>
          {stories.length > 0 ? (
            <div className={styles.storyGrid}>
              {stories.map((story) => (
                <a
                  className={styles.storyCard}
                  data-card="case"
                  href={story.href}
                  key={story.id}
                >
                  {story.image ? (
                    <Photo className={styles.storyCover} src={story.image} alt={story.title} />
                  ) : (
                    <span
                      className={`${styles.mediaFallback} ${styles.storyCover}`}
                      aria-hidden="true"
                    >
                      {story.customer?.title.slice(0, 1) || 'W'}
                    </span>
                  )}
                  <div className={styles.storyBody}>
                    {story.customer && (
                      <div className={styles.storyCustomer}>
                        <Photo
                          className={styles.storyLogo}
                          src={story.customer.logo || ''}
                          alt={story.customer.title}
                        />
                        <strong>{story.customer.title}</strong>
                      </div>
                    )}
                    <h3>{story.title}</h3>
                    {story.description && <p>{story.description}</p>}
                    <div className={styles.storyMeta}>
                      {story.publishedAt && <span>{dateLabel(story.publishedAt)}</span>}
                      <span className={styles.action}>{copy.readStory} →</span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          ) : (
            <p className={styles.empty}>{copy.empty}</p>
          )}
        </div>
      </section>

      <section className={styles.cta} data-theme="dark" aria-labelledby="case-cta-title">
        <div className={`site-container ${styles.ctaInner}`}>
          <div className={styles.ctaCopy}>
            <h2 id="case-cta-title">{copy.ctaTitle}</h2>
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
