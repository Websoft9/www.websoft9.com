'use client'

import { useState } from 'react'
import { Button } from '@websoft9/ui'
import { Websoft9Logo, Websoft9Mark, Websoft9Wordmark } from '@websoft9/brand'
import styles from './ShopView.module.css'

export type DesignKey = 'mark' | 'wordmark' | 'lockup'
export type ColorKey = 'midnight' | 'paper' | 'cobalt' | 'mist'
export type SizeKey = 'S' | 'M' | 'L' | 'XL' | 'XXL'

export type ShopCopy = {
  seoTitle: string
  seoDescription: string
  preview: string
  hero: {
    kicker: string
    title: string
    description: string
    primaryLabel: string
    secondaryLabel: string
    stageLabel: string
    stageMeta: string
    artAlt: string
    productName: string
    productMeta: string
  }
  config: {
    kicker: string
    title: string
    description: string
    designLabel: string
    designs: { key: DesignKey; name: string; note: string }[]
    colorLabel: string
    colors: { key: ColorKey; name: string }[]
    sizeLabel: string
    sizes: SizeKey[]
    quantityLabel: string
    decrease: string
    increase: string
    add: string
    added: string
    bagTitle: string
    bagEmpty: string
    remove: string
    bagCountOne: string
    bagCountOther: string
    previewNotice: string
    stageLabel: string
    stagePrintLabel: string
    sizeChip: string
    quantityChip: string
    mockupAltTemplate: string
  }
  notes: {
    kicker: string
    title: string
    description: string
    linkLabel: string
    cards: { key: DesignKey; title: string; body: string }[]
  }
  faq: {
    kicker: string
    title: string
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

type BagItem = {
  key: string
  design: DesignKey
  color: ColorKey
  size: SizeKey
  qty: number
}

const PRINT_TONES: Record<ColorKey, 'brand' | 'white' | 'black'> = {
  midnight: 'white',
  paper: 'brand',
  cobalt: 'white',
  mist: 'brand',
}

const THUMB_SIZE: Record<DesignKey, { width: number; height: number }> = {
  mark: { width: 28, height: 30 },
  wordmark: { width: 84, height: 16 },
  lockup: { width: 96, height: 24 },
}

function LogoMark({
  design,
  tone = 'brand',
  fluid = false,
}: {
  design: DesignKey
  tone?: 'brand' | 'white' | 'black'
  fluid?: boolean
}) {
  const { width, height } = THUMB_SIZE[design]
  const w = fluid ? '100%' : width
  const h = fluid ? '100%' : height
  if (design === 'mark') return <Websoft9Mark width={w} height={h} tone={tone} />
  if (design === 'wordmark') return <Websoft9Wordmark width={w} height={h} tone={tone} />
  return <Websoft9Logo width={w} height={h} tone={tone} />
}

function TeeMockup({
  design,
  color,
  label,
  className = '',
}: {
  design: DesignKey
  color: ColorKey
  label: string
  className?: string
}) {
  return (
    <div
      className={`${styles.tee} ${className}`}
      data-design={design}
      data-color={color}
      role="img"
      aria-label={label}
    >
      <svg
        className={styles.teeSvg}
        viewBox="0 0 520 560"
        aria-hidden="true"
        focusable="false"
      >
        <path
          className={styles.teeBody}
          d="M177 66C150 72 122 84 96 104L44 146L88 212L132 184V492C132 508 144 520 160 520H360C376 520 388 508 388 492V184L432 212L476 146L424 104C398 84 370 72 343 66C326 92 296 106 260 106C224 106 194 92 177 66Z"
        />
        <path
          className={styles.teeCollar}
          d="M177 66C194 92 224 106 260 106C296 106 326 92 343 66"
        />
        <path
          className={styles.teeSeam}
          d="M177 66C156 90 140 132 132 184M343 66C364 90 380 132 388 184"
        />
        <path
          className={styles.teeHem}
          d="M54 152L90 206M466 152L430 206M144 504H376"
        />
        <path
          className={styles.teeFold}
          d="M208 246C204 318 208 390 220 464M312 246C316 318 312 390 300 464"
        />
      </svg>
      <span className={styles.print} aria-hidden="true">
        <LogoMark design={design} tone={PRINT_TONES[color]} fluid />
      </span>
    </div>
  )
}

function fill(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    values[key] === undefined ? '' : String(values[key]),
  )
}

export function ShopView({
  copy,
  brandHref,
  contactHref,
}: {
  copy: ShopCopy
  brandHref: string
  contactHref: string
}) {
  const [design, setDesign] = useState<DesignKey>('lockup')
  const [color, setColor] = useState<ColorKey>('cobalt')
  const [size, setSize] = useState<SizeKey>('M')
  const [quantity, setQuantity] = useState(1)
  const [bag, setBag] = useState<BagItem[]>([])
  const [message, setMessage] = useState('')

  const designName = (key: DesignKey) =>
    copy.config.designs.find((item) => item.key === key)?.name ?? key
  const colorName = (key: ColorKey) =>
    copy.config.colors.find((item) => item.key === key)?.name ?? key

  const mockupLabel = fill(copy.config.mockupAltTemplate, {
    design: designName(design),
    color: colorName(color),
    size,
  })
  const itemCount = bag.reduce((total, item) => total + item.qty, 0)
  const itemCountLabel = fill(
    itemCount === 1 ? copy.config.bagCountOne : copy.config.bagCountOther,
    { n: itemCount },
  )

  function addToBag() {
    const key = `${design}-${color}-${size}`
    setBag((items) => {
      const existing = items.find((item) => item.key === key)
      if (existing)
        return items.map((item) =>
          item.key === key ? { ...item, qty: item.qty + quantity } : item,
        )
      return [...items, { key, design, color, size, qty: quantity }]
    })
    setMessage(
      fill(copy.config.added, {
        design: designName(design),
        color: colorName(color),
        size,
      }),
    )
  }

  function removeItem(key: string) {
    setBag((items) => items.filter((item) => item.key !== key))
  }

  return (
    <div className={styles.page} data-w9="marketing" data-preview="shop">
      <section className={styles.hero} data-theme="dark" aria-labelledby="shop-title">
        <div className={`site-container ${styles.heroGrid}`}>
          <div className={styles.heroCopy}>
            <p className={styles.previewBadge}>
              <span aria-hidden="true" />
              {copy.preview}
            </p>
            <p className="site-kicker">{copy.hero.kicker}</p>
            <h1 id="shop-title">{copy.hero.title}</h1>
            <p className={styles.heroLead}>{copy.hero.description}</p>
            <div className="site-hero-actions">
              <Button asChild>
                <a href="#tees">
                  {copy.hero.primaryLabel} <span aria-hidden="true">↓</span>
                </a>
              </Button>
              <Button asChild variant="outline">
                <a href={brandHref} target="_blank" rel="noopener noreferrer">
                  {copy.hero.secondaryLabel}
                </a>
              </Button>
            </div>
          </div>
          <div className={styles.heroStage} data-theme="light">
            <div className={styles.stageTop}>
              <span>{copy.hero.stageLabel}</span>
              <span>{copy.hero.stageMeta}</span>
            </div>
            <TeeMockup
              design="lockup"
              color="cobalt"
              label={copy.hero.artAlt}
              className={styles.heroTee}
            />
            <div className={styles.stageBottom}>
              <div>
                <strong>{copy.hero.productName}</strong>
                <span>{copy.hero.productMeta}</span>
              </div>
              <span className={styles.stageIndex} aria-hidden="true">
                01
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.builder} id="tees" aria-labelledby="shop-builder-title">
        <div className={`site-container ${styles.builderGrid}`}>
          <div className={styles.stage} data-theme="light">
            <div className={styles.stageTop}>
              <span>{copy.config.stageLabel}</span>
              <span>{copy.config.stagePrintLabel}</span>
            </div>
            <TeeMockup
              design={design}
              color={color}
              label={mockupLabel}
              className={styles.builderTee}
            />
            <div className={styles.stageChips} aria-hidden="true">
              <span>
                {copy.config.sizeChip} {size}
              </span>
              <span>
                {copy.config.quantityChip} {quantity}
              </span>
            </div>
          </div>

          <div className={styles.controlsColumn}>
            <div className={styles.builderHead}>
              <p className="site-kicker">{copy.config.kicker}</p>
              <h2 className="site-title" id="shop-builder-title">
                {copy.config.title}
              </h2>
              <p>{copy.config.description}</p>
            </div>

            <form
              className={styles.form}
              onSubmit={(event) => {
                event.preventDefault()
                addToBag()
              }}
            >
              <fieldset className={styles.group}>
                <legend>{copy.config.designLabel}</legend>
                <div className={styles.designGrid}>
                  {copy.config.designs.map((item) => (
                    <label
                      className={styles.designOption}
                      data-selected={design === item.key}
                      key={item.key}
                    >
                      <input
                        className={styles.srOnly}
                        type="radio"
                        name="shop-design"
                        value={item.key}
                        checked={design === item.key}
                        onChange={() => setDesign(item.key)}
                      />
                      <span className={styles.designThumb} data-theme="light" aria-hidden="true">
                        <LogoMark design={item.key} tone="brand" />
                      </span>
                      <span className={styles.designText}>
                        <strong>{item.name}</strong>
                        <small>{item.note}</small>
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset className={styles.group}>
                <legend>{copy.config.colorLabel}</legend>
                <div className={styles.swatches}>
                  {copy.config.colors.map((item) => (
                    <label
                      className={styles.swatch}
                      data-selected={color === item.key}
                      key={item.key}
                    >
                      <input
                        className={styles.srOnly}
                        type="radio"
                        name="shop-color"
                        value={item.key}
                        checked={color === item.key}
                        onChange={() => setColor(item.key)}
                      />
                      <span
                        className={styles.swatchDot}
                        data-color={item.key}
                        aria-hidden="true"
                      />
                      <span>{item.name}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset className={styles.group}>
                <legend>{copy.config.sizeLabel}</legend>
                <div className={styles.sizes}>
                  {copy.config.sizes.map((item) => (
                    <label
                      className={styles.sizeOption}
                      data-selected={size === item}
                      key={item}
                    >
                      <input
                        className={styles.srOnly}
                        type="radio"
                        name="shop-size"
                        value={item}
                        checked={size === item}
                        onChange={() => setSize(item)}
                      />
                      <span>{item}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className={styles.formActions}>
                <div className={styles.quantity}>
                  <span className={styles.quantityLabel} id="shop-quantity-label">
                    {copy.config.quantityLabel}
                  </span>
                  <div
                    className={styles.stepper}
                    role="group"
                    aria-labelledby="shop-quantity-label"
                  >
                    <button
                      type="button"
                      className={styles.stepButton}
                      onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                      disabled={quantity <= 1}
                      aria-label={copy.config.decrease}
                    >
                      −
                    </button>
                    <output className={styles.qtyValue} aria-live="polite">
                      {quantity}
                    </output>
                    <button
                      type="button"
                      className={styles.stepButton}
                      onClick={() => setQuantity((value) => Math.min(9, value + 1))}
                      disabled={quantity >= 9}
                      aria-label={copy.config.increase}
                    >
                      +
                    </button>
                  </div>
                </div>
                <Button type="submit" className={styles.addButton}>
                  {copy.config.add}
                </Button>
              </div>
            </form>

            <p className={styles.status} role="status" aria-live="polite">
              {message}
            </p>

            <section className={styles.bag} aria-labelledby="shop-bag-title">
              <div className={styles.bagHead}>
                <h3 id="shop-bag-title">{copy.config.bagTitle}</h3>
                <span className={styles.bagCount}>{itemCountLabel}</span>
              </div>
              {bag.length ? (
                <ul className={styles.bagList}>
                  {bag.map((item) => (
                    <li className={styles.bagItem} key={item.key}>
                      <span
                        className={styles.bagSwatch}
                        data-color={item.color}
                        aria-hidden="true"
                      />
                      <span className={styles.bagText}>
                        <strong>
                          {designName(item.design)} · {colorName(item.color)} · {item.size}
                        </strong>
                        <small>
                          {copy.config.quantityLabel} {item.qty}
                        </small>
                      </span>
                      <button
                        type="button"
                        className={styles.remove}
                        onClick={() => removeItem(item.key)}
                        aria-label={`${copy.config.remove} ${designName(item.design)} ${colorName(item.color)} ${item.size}`}
                      >
                        {copy.config.remove}
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className={styles.bagEmpty}>{copy.config.bagEmpty}</p>
              )}
              <p className={styles.notice}>{copy.config.previewNotice}</p>
            </section>
          </div>
        </div>
      </section>

      <section className={styles.notes} aria-labelledby="shop-notes-title">
        <div className="site-container">
          <div className={styles.sectionHead}>
            <div>
              <p className="site-kicker">{copy.notes.kicker}</p>
              <h2 className="site-title" id="shop-notes-title">
                {copy.notes.title}
              </h2>
            </div>
            <div className={styles.notesIntro}>
              <p>{copy.notes.description}</p>
              <a
                className={styles.link}
                href={brandHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                {copy.notes.linkLabel} <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
          <div className={styles.noteGrid}>
            {copy.notes.cards.map((card) => (
              <article className={styles.noteCard} data-card="shop-print" key={card.key}>
                <div className={styles.notePlate} data-theme="light" aria-hidden="true">
                  <span className={styles.noteLogo} data-design={card.key}>
                    <LogoMark design={card.key} tone="brand" fluid />
                  </span>
                </div>
                <h3>{card.title}</h3>
                <p>{card.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.faq} id="faq" aria-labelledby="shop-faq-title">
        <div className="site-container">
          <div className={styles.faqHead}>
            <p className="site-kicker">{copy.faq.kicker}</p>
            <h2 className="site-title" id="shop-faq-title">
              {copy.faq.title}
            </h2>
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

      <section className={styles.cta} data-theme="dark" aria-labelledby="shop-cta-title">
        <div className={`site-container ${styles.ctaInner}`}>
          <div className={styles.ctaCopy}>
            <p className="site-kicker">{copy.cta.kicker}</p>
            <h2 id="shop-cta-title">{copy.cta.title}</h2>
            <p>{copy.cta.description}</p>
          </div>
          <div className={styles.ctaActions}>
            <Button asChild>
              <a href={contactHref}>{copy.cta.primaryLabel}</a>
            </Button>
            <Button asChild variant="outline">
              <a href="#tees">{copy.cta.secondaryLabel}</a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
