import { Button } from '@websoft9/ui'
import { localLink, type Locale } from '@/data/routes'
import type { CustomersCopy } from '@/data/site-copy'
import { Photo } from '@/components/site/Media'
import styles from './customers.module.css'

export type CustomerStat = {
  id: number
  value: string
  title: string
  subtitle?: string | null
}

export type CustomerOrganization = {
  id: number
  title: string
  description?: string | null
  websiteUrl?: string | null
  logo?: string
}

export type CustomerStory = {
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

export function CustomersView({
  lang,
  copy,
  stats,
  stories,
  organizations,
}: {
  lang: Locale
  copy: CustomersCopy
  stats: CustomerStat[]
  stories: CustomerStory[]
  organizations: CustomerOrganization[]
}) {
  const actionHref = localLink(lang, copy.action.url) || '#stories'
  const secondaryHref = localLink(lang, copy.secondary.url)
  const heroLogos = organizations.slice(0, 6)
  const [featured, ...moreStories] = stories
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
      <section className={styles.hero} data-theme="dark" aria-labelledby="customers-title">
        <div className={`site-container ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <p className="site-kicker">{copy.kicker}</p>
            <h1 id="customers-title">{copy.title}</h1>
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
          {heroLogos.length > 0 && (
            <div className={styles.heroPanel} data-theme="light">
              <p className={styles.heroPanelLabel}>{copy.heroPanelLabel}</p>
              <div className={styles.heroLogos}>
                {heroLogos.map((organization) => (
                  <div className={styles.heroLogo} key={organization.id}>
                    <Photo
                      src={organization.logo || ''}
                      alt={organization.title}
                    />
                    <span>{organization.title}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {(stats.length > 0 || organizations.length > 0) && (
        <section className={styles.trust} aria-labelledby="customers-trust-title">
          <div className="site-container">
            <div className={styles.sectionHead}>
              <h2 className="site-title" id="customers-trust-title">
                {copy.logosTitle}
              </h2>
              <p>{copy.logosDescription}</p>
            </div>
            {stats.length > 0 && (
              <div className={styles.statsBlock}>
                <h3 className={styles.statsTitle}>{copy.statsTitle}</h3>
                <div className={styles.stats}>
                  {stats.map((stat) => (
                    <div className={styles.stat} key={stat.id}>
                      <strong>{stat.value}</strong>
                      <span>{stat.title}</span>
                      {stat.subtitle && <small>{stat.subtitle}</small>}
                    </div>
                  ))}
                </div>
              </div>
            )}
            {organizations.length > 0 && (
              <div className={styles.logos}>
                {organizations.map((organization) => {
                  const href = localLink(lang, organization.websiteUrl)
                  const content = (
                    <>
                      <Photo
                        src={organization.logo || ''}
                        alt={organization.title}
                      />
                      <span>{organization.title}</span>
                    </>
                  )
                  return href ? (
                    <a
                      className={styles.logoCard}
                      key={organization.id}
                      href={href}
                      title={organization.title}
                      rel="noopener noreferrer"
                    >
                      {content}
                    </a>
                  ) : (
                    <div className={styles.logoCard} key={organization.id}>
                      {content}
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {featured && (
        <section className={styles.stories} id="stories" aria-labelledby="customers-stories-title">
          <div className="site-container">
            <div className={styles.sectionHead}>
              <h2 className="site-title" id="customers-stories-title">
                {copy.storiesTitle}
              </h2>
              <p>{copy.storiesDescription}</p>
            </div>
            <a className={styles.featured} href={featured.href}>
              {featured.image ? (
                <Photo
                  className={styles.featuredMedia}
                  src={featured.image}
                  alt={featured.title}
                />
              ) : (
                <span className={styles.mediaFallback} aria-hidden="true">
                  {featured.customer?.title.slice(0, 1) || 'W'}
                </span>
              )}
              <div className={styles.featuredBody}>
                <span className={styles.badge}>{copy.featuredBadge}</span>
                {featured.customer && (
                  <div className={styles.storyCustomer}>
                    <Photo
                      className={styles.storyLogo}
                      src={featured.customer.logo || ''}
                      alt={featured.customer.title}
                    />
                    <strong>{featured.customer.title}</strong>
                  </div>
                )}
                <h3>{featured.title}</h3>
                {featured.description && <p>{featured.description}</p>}
                <div className={styles.storyMeta}>
                  {featured.publishedAt && <span>{dateLabel(featured.publishedAt)}</span>}
                  <span className={styles.action}>{copy.readStory} →</span>
                </div>
              </div>
            </a>
            {moreStories.length > 0 && (
              <div className={styles.storyGrid}>
                {moreStories.map((story) => (
                  <a className={styles.storyCard} href={story.href} key={story.id}>
                    {story.image ? (
                      <Photo
                        className={styles.storyCover}
                        src={story.image}
                        alt={story.title}
                      />
                    ) : (
                      <span
                        className={`${styles.mediaFallback} ${styles.storyCover}`}
                        aria-hidden="true"
                      >
                        {story.customer?.title.slice(0, 1) || 'W'}
                      </span>
                    )}
                    <div className={styles.storyCardBody}>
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
            )}
          </div>
        </section>
      )}

      {organizations.length > 0 && (
        <section className={styles.directory} aria-labelledby="customers-directory-title">
          <div className="site-container">
            <div className={styles.sectionHead}>
              <h2 className="site-title" id="customers-directory-title">
                {copy.directoryTitle}
              </h2>
              <p>{copy.directoryDescription}</p>
            </div>
            <div className={styles.directoryGrid}>
              {organizations.map((organization) => {
                const href = localLink(lang, organization.websiteUrl)
                const body = (
                  <>
                    <div className={styles.orgCardHead}>
                      <Photo
                        className={styles.orgCardLogo}
                        src={organization.logo || ''}
                        alt={organization.title}
                      />
                    </div>
                    <h3>{organization.title}</h3>
                    {organization.description && <p>{organization.description}</p>}
                    {href && (
                      <span className={styles.orgCardAction}>
                        {copy.website} →
                      </span>
                    )}
                  </>
                )
                return href ? (
                  <a
                    className={styles.orgCard}
                    href={href}
                    key={organization.id}
                    rel="noopener noreferrer"
                  >
                    {body}
                  </a>
                ) : (
                  <div className={styles.orgCard} key={organization.id}>
                    {body}
                  </div>
                )
              })}
            </div>
          </div>
        </section>
      )}

      <section className={styles.cta} data-theme="dark" aria-labelledby="customers-cta-title">
        <div className={`site-container ${styles.ctaInner}`}>
          <div className={styles.ctaCopy}>
            <h2 id="customers-cta-title">{copy.ctaTitle}</h2>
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
