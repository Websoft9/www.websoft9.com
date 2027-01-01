'use client'

import { useState } from 'react'
import type { StaticImageData } from 'next/image'
import { Button } from '@websoft9/ui'
import { Websoft9Mark } from '@websoft9/brand'
import {
  BadgeCheck,
  Check,
  HeartHandshake,
  LifeBuoy,
  Lightbulb,
  Sparkles,
  UsersRound,
  type LucideIcon,
} from 'lucide-react'
import { Photo } from '@/components/site/Media'
import teamCollaboration from '../_assets/team-collaboration.webp'
import teamMeeting from '../_assets/team-meeting.webp'
import teamNotes from '../_assets/team-notes.webp'
import styles from './SuccessView.module.css'

export type WorkflowStageKey = 'understand' | 'configure' | 'operate' | 'improve'

export type SuccessCopy = {
  seoTitle: string
  seoDescription: string
  preview: string
  placeholderLabel: string
  previewNotice: string
  hero: {
    kicker: string
    title: string
    description: string
    primaryLabel: string
    secondaryLabel: string
    panelLabel: string
    panelMeta: string
    panelAlt: string
    centerTitle: string
    centerBody: string
    aiTitle: string
    aiBody: string
    teamTitle: string
    teamBody: string
    loopLabel: string
  }
  why: {
    kicker: string
    title: string
    description: string
    items: { number: string; title: string; body: string }[]
  }
  workflow: {
    kicker: string
    title: string
    description: string
    aiLabel: string
    teamLabel: string
    stagesLabel: string
    stages: {
      key: WorkflowStageKey
      name: string
      summary: string
      ai: string[]
      team: string[]
    }[]
    stageNote: string
  }
  roles: {
    kicker: string
    title: string
    description: string
    sizeLabel: string
    sizeValue: string
    peopleLabel: string
    people: { key: string; role: string; name: string; photoLabel: string }[]
    photosCaption: string
    photosCredit: string
    photos: { key: string; alt: string }[]
    items: { key: string; title: string; body: string }[]
  }
  testimonials: {
    kicker: string
    title: string
    description: string
    items: { key: string; quote: string; name: string; role: string; company: string }[]
  }
  guardrails: {
    kicker: string
    title: string
    description: string
    commitmentsLabel: string
    commitments: { label: string; value: string }[]
    items: { title: string; body: string }[]
  }
  faq: {
    kicker: string
    title: string
    proofTitle: string
    proofLinks: { label: string; href: string }[]
    items: { question: string; answer: string; linkLabel?: string }[]
  }
  cta: {
    kicker: string
    title: string
    description: string
    primaryLabel: string
    secondaryLabel: string
  }
}

const ROLE_ICONS: Record<string, LucideIcon> = {
  csm: HeartHandshake,
  consultant: Lightbulb,
  operations: LifeBuoy,
}

const WHY_ICONS: LucideIcon[] = [Sparkles, HeartHandshake, BadgeCheck]

const TEAM_PHOTOS: Record<string, StaticImageData> = {
  collaboration: teamCollaboration,
  meeting: teamMeeting,
  notes: teamNotes,
}

export function SuccessView({
  copy,
  contactHref,
  servicesHref,
  customersHref,
  caseHref,
}: {
  copy: SuccessCopy
  contactHref: string
  servicesHref: string
  customersHref: string
  caseHref: string
}) {
  const [activeStage, setActiveStage] = useState<WorkflowStageKey>('understand')
  const stage =
    copy.workflow.stages.find((item) => item.key === activeStage) ?? copy.workflow.stages[0]
  const proofHrefs: Record<string, string> = {
    '/customers': customersHref,
    '/case': caseHref,
  }

  return (
    <div className={styles.page} data-w9="marketing" data-preview="customer-success">
      <section className={styles.hero} data-theme="dark" aria-labelledby="success-title">
        <div className={`site-container ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <p className={styles.previewBadge}>
              <span aria-hidden="true" />
              {copy.preview}
            </p>
            <p className="site-kicker">{copy.hero.kicker}</p>
            <h1 id="success-title">{copy.hero.title}</h1>
            <p className={styles.heroLead}>{copy.hero.description}</p>
            <div className="site-hero-actions">
              <Button asChild>
                <a href={contactHref}>{copy.hero.primaryLabel}</a>
              </Button>
              <Button asChild variant="outline">
                <a href={servicesHref}>{copy.hero.secondaryLabel}</a>
              </Button>
            </div>
          </div>

          <div className={styles.model} data-theme="light" role="img" aria-label={copy.hero.panelAlt}>
            <div className={styles.modelTop}>
              <span>{copy.hero.panelLabel}</span>
              <span>{copy.hero.panelMeta}</span>
            </div>
            <div className={styles.modelCanvas} aria-hidden="true">
              <div className={styles.modelLanes}>
                <div className={styles.modelNode} data-tone="ai">
                  <span className={styles.modelNodeIcon}>
                    <Websoft9Mark width={24} height={26} tone="brand" />
                  </span>
                  <strong>{copy.hero.aiTitle}</strong>
                  <small>{copy.hero.aiBody}</small>
                </div>
                <div className={styles.modelNode} data-tone="team">
                  <span className={styles.modelNodeIcon}>
                    <UsersRound size={22} strokeWidth={1.7} aria-hidden />
                  </span>
                  <strong>{copy.hero.teamTitle}</strong>
                  <small>{copy.hero.teamBody}</small>
                </div>
              </div>
              <svg
                className={styles.connector}
                viewBox="0 0 480 64"
                preserveAspectRatio="none"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M120 0V22C120 40 180 44 240 44C300 44 360 40 360 22V0" />
                <path d="M240 44V64" />
                <circle cx="240" cy="44" r="5" />
              </svg>
              <div className={styles.modelGoal}>
                <span className={styles.goalMark}>
                  <Websoft9Mark width={22} height={24} tone="brand" />
                </span>
                <span className={styles.goalText}>
                  <strong>{copy.hero.centerTitle}</strong>
                  <small>{copy.hero.centerBody}</small>
                </span>
              </div>
            </div>
            <div className={styles.modelFoot}>
              <span>{copy.hero.loopLabel}</span>
              <span className={styles.modelPulse} aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className={styles.previewNotice} role="note">
        <div className={`site-container ${styles.previewNoticeInner}`}>
          <span className={styles.noticeTag}>{copy.placeholderLabel}</span>
          <span>{copy.previewNotice}</span>
        </div>
      </div>

      <section className={styles.why} aria-labelledby="success-why-title">
        <div className="site-container">
          <div className={styles.sectionHead}>
            <div>
              <p className="site-kicker">{copy.why.kicker}</p>
              <h2 className="site-title" id="success-why-title">
                {copy.why.title}
              </h2>
            </div>
            <p className={styles.sectionIntro}>{copy.why.description}</p>
          </div>
          <div className={styles.whyGrid}>
            {copy.why.items.map((item, index) => {
              const Icon = WHY_ICONS[index] ?? Sparkles
              return (
                <article className={styles.whyCard} data-card="success-why" key={item.number}>
                  <div className={styles.whyTop}>
                    <span className={styles.whyNumber} aria-hidden="true">
                      {item.number}
                    </span>
                    <span className={styles.whyIcon} aria-hidden="true">
                      <Icon size={20} strokeWidth={1.8} />
                    </span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className={styles.workflow} aria-labelledby="success-workflow-title">
        <div className="site-container">
          <div className={styles.sectionHead}>
            <div>
              <p className="site-kicker">{copy.workflow.kicker}</p>
              <h2 className="site-title" id="success-workflow-title">
                {copy.workflow.title}
              </h2>
            </div>
            <p className={styles.sectionIntro}>{copy.workflow.description}</p>
          </div>

          <div className={styles.workflowGrid}>
            <fieldset className={styles.stageSelector}>
              <legend className={styles.srOnly}>{copy.workflow.stagesLabel}</legend>
              {copy.workflow.stages.map((item, index) => (
                <label
                  className={styles.stageOption}
                  data-selected={activeStage === item.key}
                  key={item.key}
                >
                  <input
                    className={styles.srOnly}
                    type="radio"
                    name="success-workflow-stage"
                    value={item.key}
                    checked={activeStage === item.key}
                    onChange={() => setActiveStage(item.key)}
                  />
                  <span className={styles.stageIndex} aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className={styles.stageName}>{item.name}</span>
                  <span className={styles.stageArrow} aria-hidden="true">
                    →
                  </span>
                </label>
              ))}
            </fieldset>

            {stage && (
              <div className={styles.stagePanel} aria-labelledby="success-stage-title">
                <div className={styles.stagePanelHead}>
                  <p className="site-kicker">{copy.workflow.kicker}</p>
                  <h3 id="success-stage-title">{stage.name}</h3>
                  <p>{stage.summary}</p>
                </div>
                <div className={styles.lanes}>
                  <div className={styles.lane} data-tone="ai">
                    <div className={styles.laneHead}>
                      <span className={styles.laneIcon}>
                        <Websoft9Mark width={18} height={20} tone="brand" />
                      </span>
                      <strong>{copy.workflow.aiLabel}</strong>
                    </div>
                    <ul>
                      {stage.ai.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </div>
                  <div className={styles.lane} data-tone="team">
                    <div className={styles.laneHead}>
                      <span className={styles.laneIcon}>
                        <UsersRound size={18} strokeWidth={1.8} aria-hidden />
                      </span>
                      <strong>{copy.workflow.teamLabel}</strong>
                    </div>
                    <ul>
                      {stage.team.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <p className={styles.stageNote}>{copy.workflow.stageNote}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className={styles.roles} aria-labelledby="success-roles-title">
        <div className="site-container">
          <div className={styles.sectionHead}>
            <div>
              <p className="site-kicker">{copy.roles.kicker}</p>
              <h2 className="site-title" id="success-roles-title">
                {copy.roles.title}
              </h2>
            </div>
            <div className={styles.rolesIntro}>
              <p className={styles.sectionIntro}>{copy.roles.description}</p>
              <span className={styles.metaChip}>
                {copy.roles.sizeLabel}: {copy.roles.sizeValue}
              </span>
            </div>
          </div>
          <div className={styles.roleGrid}>
            {copy.roles.items.map((item) => {
              const Icon = ROLE_ICONS[item.key] ?? BadgeCheck
              return (
                <article className={styles.roleCard} data-card="success-role" key={item.key}>
                  <span className={styles.roleIcon} aria-hidden="true">
                    <Icon size={24} strokeWidth={1.7} />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              )
            })}
          </div>
          <figure className={styles.teamGalleryFigure}>
            <div className={styles.teamGallery}>
              {copy.roles.photos.map((item, index) => {
                const photo = TEAM_PHOTOS[item.key]
                if (!photo) return null
                return (
                  <div
                    className={styles.teamPhoto}
                    data-slot={index === 0 ? 'wide' : 'small'}
                    key={item.key}
                  >
                    <Photo src={photo.src} alt={item.alt} className={styles.teamPhotoImg} />
                  </div>
                )
              })}
            </div>
            <figcaption className={styles.teamGalleryCaption}>
              <span className={styles.placeholderTag}>{copy.placeholderLabel}</span>
              <span>{copy.roles.photosCaption}</span>
              <small>{copy.roles.photosCredit}</small>
            </figcaption>
          </figure>

          <div className={styles.peopleBlock}>
            <div className={styles.peopleHead}>
              <h3>{copy.roles.peopleLabel}</h3>
              <span className={styles.placeholderTag}>{copy.placeholderLabel}</span>
            </div>
            <div className={styles.peopleGrid}>
              {copy.roles.people.map((person) => (
                <article className={styles.personCard} key={person.key}>
                  <div className={styles.photoPlaceholder}>
                    <UsersRound size={26} strokeWidth={1.5} aria-hidden />
                    <span>{person.photoLabel}</span>
                  </div>
                  <div className={styles.personText}>
                    <strong>{person.name}</strong>
                    <span>{person.role}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.testimonials} aria-labelledby="success-testimonials-title">
        <div className="site-container">
          <div className={styles.sectionHead}>
            <div>
              <p className="site-kicker">{copy.testimonials.kicker}</p>
              <h2 className="site-title" id="success-testimonials-title">
                {copy.testimonials.title}
              </h2>
            </div>
            <p className={styles.sectionIntro}>{copy.testimonials.description}</p>
          </div>
          <div className={styles.quoteGrid}>
            {copy.testimonials.items.map((item) => (
              <figure className={styles.quoteCard} key={item.key}>
                <span className={styles.placeholderTag}>{copy.placeholderLabel}</span>
                <blockquote>{item.quote}</blockquote>
                <figcaption>
                  <span className={styles.quoteAvatar} aria-hidden="true">
                    <UsersRound size={18} strokeWidth={1.7} />
                  </span>
                  <span className={styles.quoteMeta}>
                    <strong>{item.name}</strong>
                    <small>
                      {item.role} · {item.company}
                    </small>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.guardrails} data-theme="dark" aria-labelledby="success-guardrails-title">
        <div className="site-container">
          <div className={styles.guardrailHead}>
            <p className={styles.guardrailKicker}>{copy.guardrails.kicker}</p>
            <h2 id="success-guardrails-title">{copy.guardrails.title}</h2>
            <p>{copy.guardrails.description}</p>
          </div>
          <div className={styles.guardrailGrid}>
            {copy.guardrails.items.map((item) => (
              <article className={styles.guardrailItem} key={item.title}>
                <span className={styles.guardrailTick} aria-hidden="true">
                  <Check size={16} strokeWidth={2.4} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
          <div className={styles.commitments}>
            <div className={styles.commitmentsHead}>
              <span>{copy.guardrails.commitmentsLabel}</span>
              <span className={styles.darkPlaceholderTag}>{copy.placeholderLabel}</span>
            </div>
            <dl className={styles.commitmentGrid}>
              {copy.guardrails.commitments.map((item) => (
                <div className={styles.commitmentItem} key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className={styles.faq} aria-labelledby="success-faq-title">
        <div className={`site-container ${styles.faqGrid}`}>
          <div className={styles.faqAside}>
            <p className="site-kicker">{copy.faq.kicker}</p>
            <h2 className="site-title" id="success-faq-title">
              {copy.faq.title}
            </h2>
            <div className={styles.proof}>
              <h3>{copy.faq.proofTitle}</h3>
              <div className={styles.proofLinks}>
                {copy.faq.proofLinks.map((link) => (
                  <a href={proofHrefs[link.href] ?? link.href} key={link.href}>
                    {link.label} <span aria-hidden="true">→</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className={styles.faqList}>
            {copy.faq.items.map((item) => (
              <details className={styles.faqItem} key={item.question}>
                <summary>{item.question}</summary>
                <p>
                  {item.answer}
                  {item.linkLabel && (
                    <>
                      {' '}
                      <a href={contactHref}>
                        {item.linkLabel} <span aria-hidden="true">→</span>
                      </a>
                    </>
                  )}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.cta} data-theme="dark" aria-labelledby="success-cta-title">
        <div className={`site-container ${styles.ctaInner}`}>
          <div className={styles.ctaCopy}>
            <p className={styles.ctaKicker}>{copy.cta.kicker}</p>
            <h2 id="success-cta-title">{copy.cta.title}</h2>
            <p>{copy.cta.description}</p>
          </div>
          <div className={styles.ctaActions}>
            <Button asChild>
              <a href={contactHref}>{copy.cta.primaryLabel}</a>
            </Button>
            <Button asChild variant="outline">
              <a href={servicesHref}>{copy.cta.secondaryLabel}</a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
