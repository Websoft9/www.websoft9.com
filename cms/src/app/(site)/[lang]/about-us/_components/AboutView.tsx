import { Button } from '@websoft9/ui'
import { pathFor, safeURL, type Locale } from '@/data/routes'
import { ui } from '@/data/ui'
import { Photo } from '@/components/site/Media'
import type { AboutCopy } from '@/data/site-copy'
import styles from './about.module.css'

function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a className={styles.arrowLink} href={href}>
      <span>{children}</span>
      <span aria-hidden="true">→</span>
    </a>
  )
}

export function AboutView({
  lang,
  copy,
  office,
  awards,
}: {
  lang: Locale
  copy: AboutCopy
  office?: string
  awards: { key: string; title: string; image?: string }[]
}) {
  const officeSrc = safeURL(office)
  return (
    <div className={styles.about} data-page="about">
      <section data-theme="dark" className={`site-hero ${styles.hero}`} aria-labelledby="page-title">
        <div className={`site-container ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <p className="site-kicker">{copy.kicker}</p>
            <h1 id="page-title">{copy.mission}</h1>
            <p className="site-lead">{copy.description}</p>
            <a className={styles.heroLink} href="#story">
              {copy.storyLink} <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className={styles.art} aria-hidden="true" />
        </div>
      </section>

      <section className="site-section" aria-labelledby="belief-title">
        <div className="site-container">
          <div className={styles.beliefIntro}>
            <div>
              <p className="site-kicker">{copy.belief.kicker}</p>
              <h2 id="belief-title" className={styles.beliefTitle}>
                {copy.belief.title}
              </h2>
            </div>
            <div className={styles.prose}>
              {copy.belief.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          <figure className={styles.concept} aria-label={copy.belief.figureLabel}>
            <div className={styles.conceptParticipants}>
              <div className={styles.participant}>
                <span className={styles.participantDot} aria-hidden="true" />
                {copy.belief.people}
              </div>
              <div className={styles.participant}>
                <span className={styles.participantDot} aria-hidden="true" />
                {copy.belief.ai}
              </div>
            </div>
            <div className={styles.conceptLines} aria-hidden="true">
              <span />
              <span />
            </div>
            <div className={styles.environment}>
              <span className={styles.environmentLabel}>{copy.belief.environment}</span>
              <ul className={styles.environmentItems}>
                {copy.belief.environmentItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className={styles.outcomeLine} aria-hidden="true" />
            <div className={styles.outcome}>
              <span className={styles.outcomeDot} aria-hidden="true" />
              {copy.belief.outcome}
            </div>
          </figure>
        </div>
      </section>

      <section className="site-section" id="story" aria-labelledby="story-title">
        <div className={`site-container ${styles.storyGrid}`}>
          <figure className={styles.officeFigure}>
            {officeSrc && <Photo src={officeSrc} alt={copy.officeAlt} className={styles.office} />}
          </figure>
          <div className={styles.storyCopy}>
            <p className="site-kicker">{copy.story.kicker}</p>
            <h2 id="story-title" className={styles.sectionTitle}>
              {copy.story.title}
            </h2>
            <div className={styles.storyProse}>
              {copy.story.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p className={styles.question}>{copy.story.question}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="site-section site-section-wash" aria-labelledby="journey-title">
        <div className="site-container">
          <header className={styles.sectionIntro}>
            <div>
              <p className="site-kicker">{copy.journey.kicker}</p>
              <h2 id="journey-title" className={styles.sectionTitle}>
                {copy.journey.title}
              </h2>
            </div>
          </header>
          <ol className={styles.journeyList}>
            {copy.journey.items.map((item, index) => (
              <li
                key={item.period}
                className={index === copy.journey.items.length - 1 ? styles.current : undefined}
              >
                <span className={styles.period}>{item.period}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ol>
          <div className={styles.sectionFooter}>
            <ArrowLink href={pathFor(lang, 'features')}>{copy.journey.link}</ArrowLink>
          </div>
        </div>
      </section>

      {awards.length > 0 && (
        <section className="site-section" aria-labelledby="recognition-title">
          <div className="site-container">
            <header className={styles.sectionIntro}>
              <div>
                <p className="site-kicker">{copy.recognition.kicker}</p>
                <h2 id="recognition-title" className={styles.sectionTitle}>
                  {copy.recognition.title}
                </h2>
              </div>
            </header>
            <div className={styles.awards}>
              {awards.map((award) => {
                const image = safeURL(award.image)
                return (
                  <figure key={award.key}>
                    {image ? (
                      <a
                        href={image}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={copy.recognition.openImage.replace('{title}', award.title)}
                      >
                        <Photo src={image} alt="" className={styles.awardImage} />
                      </a>
                    ) : (
                      <div className={styles.awardPlaceholder} aria-hidden="true" />
                    )}
                    <figcaption>{award.title}</figcaption>
                  </figure>
                )
              })}
            </div>
            <div className={styles.sectionFooter}>
              <ArrowLink href={pathFor(lang, 'awards')}>{copy.recognition.allLink}</ArrowLink>
            </div>
          </div>
        </section>
      )}

      <section className="site-section" aria-labelledby="culture-title">
        <div className={`site-container ${styles.cultureGrid}`}>
          <div className={styles.cultureIntro}>
            <p className="site-kicker">{copy.culture.kicker}</p>
            <h2 id="culture-title" className={styles.sectionTitle}>
              {copy.culture.title}
            </h2>
            <p className={styles.intro}>{copy.culture.intro}</p>
            <ArrowLink href={pathFor(lang, 'careers')}>{copy.culture.link}</ArrowLink>
          </div>
          <ol className={styles.principles}>
            {copy.culture.principles.map((principle, index) => (
              <li key={principle.title}>
                <span className={styles.principleNumber} aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3>{principle.title}</h3>
                  <p>{principle.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section data-theme="dark" className={styles.contact} aria-labelledby="contact-title">
        <div className={`site-container ${styles.contactInner}`}>
          <div>
            <h2 id="contact-title">{copy.contact.title}</h2>
            <p>{copy.contact.body}</p>
          </div>
          <Button asChild>
            <a href={pathFor(lang, 'contact-us')}>{ui[lang].contact}</a>
          </Button>
        </div>
      </section>
    </div>
  )
}
