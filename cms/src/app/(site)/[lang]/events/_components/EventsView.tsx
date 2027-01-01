import { Button } from '@websoft9/ui'
import type { EventsCopy } from '@/data/site-copy'
import styles from './EventsView.module.css'

export function EventsView({ copy, recapHref }: { copy: EventsCopy; recapHref: string }) {
  return (
    <div className={styles.page} data-w9="marketing">
      <section className={styles.hero} aria-labelledby="events-title">
        <div className={`site-container ${styles.heroInner}`}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>
              <span />
              {copy.kicker}
            </p>
            <h1 id="events-title">{copy.title}</h1>
            <p className={styles.lead}>{copy.description}</p>
            <Button asChild>
              <a href="#schedule">{copy.browseSchedule} <span aria-hidden="true">↓</span></a>
            </Button>
          </div>
          <div className={styles.art} data-theme="dark" aria-hidden="true">
            <svg viewBox="0 0 480 252" fill="none" focusable="false">
              <path className={styles.guides} d="M0 38h480M0 214h480M48 0v252M432 0v252M0 126h480M240 0v252" />
              <path className={styles.guides} d="M42 38h12m-6-6v12m378-6h12m-6-6v12M42 214h12m-6-6v12m378-6h12m-6-6v12" />
              <rect className={styles.layer} x="168" y="56" width="220" height="140" rx="8" />
              <rect className={styles.layer} x="144" y="48" width="220" height="140" rx="8" />
              <rect className={styles.calendar} x="120" y="40" width="220" height="140" rx="8" />
              <path className={styles.calendarRules} d="M120 77h220m-183-48v22m146-22v22M148 104h164m-164 23h164m-164 23h164" />
              <path className={styles.accent} d="M167 104h47m24 23h57m-101 23h31" />
            </svg>
          </div>
        </div>
      </section>

      <div className={`site-container ${styles.agenda}`}>
        <section id="schedule" className={styles.panel} tabIndex={-1} aria-labelledby="schedule-title">
          <h2 id="schedule-title">{copy.scheduleTitle}</h2>
          <div className={`${styles.entry} ${styles.empty}`}>
            <h3>{copy.emptyTitle}</h3>
            <p>{copy.emptyDescription}</p>
          </div>
        </section>
        <section className={styles.panel} aria-labelledby="archive-title">
          <h2 id="archive-title">{copy.archiveTitle}</h2>
          <article className={styles.entry}>
            <time dateTime={copy.recap.year}>{copy.recap.year}</time>
            <h3>{copy.recap.title}</h3>
            <p>{copy.recap.description}</p>
            <a className={styles.recap} href={recapHref}>
              {copy.readRecap} <span aria-hidden="true">→</span>
            </a>
          </article>
        </section>
      </div>
    </div>
  )
}
