'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { Websoft9Logo } from '@websoft9/brand'
import { Button } from '@websoft9/ui'
import { ChevronDown, Menu, X } from 'lucide-react'
import type { Nav } from '@/data/site'

function VerticalLinks({ items, onNavigate }: { items: Nav[]; onNavigate?: () => void }) {
  return (
    <ul className="site-mega-links">
      {items.map((item, index) =>
        item.children.length ? (
          <li className="site-mega-subgroup" key={`${item.label}-${item.href}-${index}`}>
            {item.href ? (
              <a className="site-mega-subtitle" href={item.href} onClick={onNavigate}>
                {item.label}
              </a>
            ) : (
              <strong className="site-mega-subtitle">{item.label}</strong>
            )}
            <VerticalLinks items={item.children} onNavigate={onNavigate} />
          </li>
        ) : (
          <li key={`${item.label}-${item.href}-${index}`}>
            <a href={item.href || '#'} onClick={onNavigate}>
              {item.label}
            </a>
          </li>
        ),
      )}
    </ul>
  )
}

function MegaGroup({ item, onNavigate }: { item: Nav; onNavigate?: () => void }) {
  if (!item.children.length)
    return (
      <div className="site-mega-group">
        <a className="site-mega-group-title" href={item.href || '#'} onClick={onNavigate}>
          {item.label}
        </a>
      </div>
    )
  return (
    <div className="site-mega-group">
      {item.href ? (
        <a className="site-mega-group-title" href={item.href} onClick={onNavigate}>
          {item.label}
        </a>
      ) : (
        <strong className="site-mega-group-title">{item.label}</strong>
      )}
      <VerticalLinks items={item.children} onNavigate={onNavigate} />
    </div>
  )
}

function hoverDevice() {
  return typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches
}

type SiteNavProps = {
  items: Nav[]
  siteName: string
  homeHref: string
  alternate: string
  hrefLang: string
  appsHref: string
  labels: { menu: string; close: string; language: string; apps: string }
}

export function SiteNav(props: SiteNavProps) {
  const pathname = usePathname()
  return <SiteNavContent key={pathname} {...props} />
}

function SiteNavContent({
  items,
  siteName,
  homeHref,
  alternate,
  hrefLang,
  appsHref,
  labels,
}: SiteNavProps) {
  const panelId = `${useId().replace(/[^a-zA-Z0-9_-]/g, '')}-mega`
  const sheetId = `${useId().replace(/[^a-zA-Z0-9_-]/g, '')}-sheet`
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const clearCloseTimer = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current)
      closeTimer.current = null
    }
  }
  const closeAll = () => {
    clearCloseTimer()
    setOpenIndex(null)
    setMobileOpen(false)
  }

  useEffect(() => {
    function onPointerDown(event: PointerEvent) {
      const target = event.target
      if (!(target instanceof Node)) return
      if (navRef.current?.contains(target)) return
      setOpenIndex(null)
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      if (mobileOpen) {
        setMobileOpen(false)
        toggleRef.current?.focus()
      } else if (openIndex !== null) {
        setOpenIndex(null)
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [mobileOpen, openIndex])

  useEffect(() => {
    if (!mobileOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = previous
    }
  }, [mobileOpen])

  useEffect(() => () => clearCloseTimer(), [])

  const openItem = openIndex === null ? null : items[openIndex]

  return (
    <>
      <nav
        ref={navRef}
        className="site-nav site-nav-desktop"
        aria-label={siteName}
        onMouseEnter={clearCloseTimer}
        onMouseLeave={() => {
          clearCloseTimer()
          closeTimer.current = setTimeout(() => setOpenIndex(null), 140)
        }}
      >
        <ul className="site-nav-list">
          {items.map((item, index) => (
            <li className="site-nav-item" key={`${item.label}-${item.href}-${index}`}>
              {item.children.length ? (
                <button
                  type="button"
                  className="site-nav-trigger"
                  aria-expanded={openIndex === index}
                  aria-controls={openIndex === index ? panelId : undefined}
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  onMouseEnter={() => {
                    if (hoverDevice()) setOpenIndex(index)
                  }}
                >
                  {item.label}
                  <ChevronDown size={14} aria-hidden />
                </button>
              ) : (
                <a className="site-nav-link" href={item.href || '#'}>
                  {item.label}
                </a>
              )}
            </li>
          ))}
        </ul>
        {openItem && (
          <div className="site-mega" id={panelId} role="region" aria-label={openItem.label}>
            <div className="site-container site-mega-inner">
              <div className="site-mega-grid">
                {openItem.children.map((group, index) => (
                  <MegaGroup
                    key={`${group.label}-${group.href}-${index}`}
                    item={group}
                    onNavigate={closeAll}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </nav>

      <button
        ref={toggleRef}
        type="button"
        className="site-mobile-toggle"
        aria-label={labels.menu}
        aria-expanded={mobileOpen}
        aria-controls={mobileOpen ? sheetId : undefined}
        onClick={() => {
          setOpenIndex(null)
          setMobileOpen(true)
        }}
      >
        <Menu size={22} aria-hidden />
      </button>

      {mobileOpen && (
        <div
          className="site-mobile-sheet"
          id={sheetId}
          role="dialog"
          aria-modal="true"
          aria-label={labels.menu}
        >
          <div className="site-mobile-sheet-head">
            <a className="site-brand" href={homeHref} aria-label={siteName} onClick={closeAll}>
              <Websoft9Logo width={140} height={35} tone="white" title={siteName} />
            </a>
            <button
              ref={closeRef}
              type="button"
              className="site-mobile-close"
              aria-label={labels.close}
              onClick={() => {
                setMobileOpen(false)
                toggleRef.current?.focus()
              }}
            >
              <X size={22} aria-hidden />
            </button>
          </div>
          <div className="site-mobile-body">
            {items.map((item, index) =>
              item.children.length ? (
                <details className="site-mobile-section" key={`${item.label}-${index}`}>
                  <summary>
                    {item.label}
                    <ChevronDown size={16} aria-hidden />
                  </summary>
                  <div className="site-mobile-groups">
                    {item.children.map((group, groupIndex) => (
                      <MegaGroup
                        key={`${group.label}-${group.href}-${groupIndex}`}
                        item={group}
                        onNavigate={closeAll}
                      />
                    ))}
                  </div>
                </details>
              ) : (
                <a
                  className="site-mobile-link"
                  href={item.href || '#'}
                  key={`${item.label}-${index}`}
                  onClick={closeAll}
                >
                  {item.label}
                </a>
              ),
            )}
          </div>
          <div className="site-mobile-actions">
            <a className="site-text-link" href={alternate} hrefLang={hrefLang}>
              {labels.language}
            </a>
            <Button asChild>
              <a href={appsHref} onClick={closeAll}>
                {labels.apps}
              </a>
            </Button>
          </div>
        </div>
      )}
    </>
  )
}
