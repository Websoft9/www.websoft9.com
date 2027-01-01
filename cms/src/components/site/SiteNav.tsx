'use client'

import { createElement, useEffect, useId, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { Websoft9Logo } from '@websoft9/brand'
import { LanguageSwitcher } from './LanguageSwitcher'
import { Photo } from './Media'
import { Button } from '@websoft9/ui'
import {
  AppWindow,
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  ChevronDown,
  CircleHelp,
  Cloud,
  Code2,
  Download,
  FileText,
  Handshake,
  HeartHandshake,
  LayoutGrid,
  Library,
  LifeBuoy,
  Lightbulb,
  Link2,
  Mail,
  Megaphone,
  Menu,
  MessageCircle,
  Newspaper,
  PlayCircle,
  Presentation,
  ReceiptText,
  Scale,
  ShoppingBag,
  Sparkles,
  Trophy,
  UserPlus,
  Users,
  UsersRound,
  Wrench,
  X,
  type LucideIcon,
} from 'lucide-react'
import type { Nav, NavCard } from '@/data/site'
import type { Locale } from '@/data/routes'

const footerPriority = [
  '/resources',
  '/apps',
  '/solutions',
  '/services',
  '/partner',
  '/partner-list',
  '/become-partner',
  '/ticket',
  '/contact-us',
]

function barePath(href: string) {
  if (!href) return ''
  if (/^https?:\/\//i.test(href)) {
    try {
      return new URL(href).pathname.replace(/\/+$/, '') || '/'
    } catch {
      return ''
    }
  }
  return href.replace(/^\/(?:zh-CN|en-US|zh|en)(?=\/|$)/, '').replace(/\/+$/, '') || '/'
}

function isExternal(href: string) {
  return /^https?:\/\//i.test(href)
}

function iconFor(item: Pick<Nav, 'label' | 'href'>): LucideIcon {
  const href = item.href || ''
  const label = item.label.toLowerCase()
  const path = barePath(href)

  if (path === '/features' || /features?|功能/.test(label)) return Sparkles
  if (path === '/promotion' || /promotion|促销/.test(label)) return Megaphone
  if (/github\.com/.test(href)) return Code2
  if (/support\.websoft9\.com/.test(href)) {
    if (path.includes('responsibility')) return HeartHandshake
    if (path.includes('legal')) return Scale
    if (path.includes('helpdesk')) return LifeBuoy
    return BookOpen
  }
  if (/community\.websoft9\.com/.test(href))
    return /chat|聊天/.test(label) ? MessageCircle : Users
  if (/community|社区/.test(label)) return Users
  if (/success stor|客户故事/.test(label)) return Trophy
  if (/awards?|荣誉|奖项/.test(label)) return Award
  if (/certificates?|资质|证书/.test(label)) return BadgeCheck
  if (/events?|活动/.test(label)) return CalendarDays
  if (/brand|品牌/.test(label)) return BadgeCheck
  if (/gift|商城/.test(label)) return ShoppingBag
  if (/vacanc|招聘/.test(label)) return BriefcaseBusiness
  if (path === '/apps' || /all applications|应用中心|全部应用/.test(label)) return LayoutGrid
  if (path.startsWith('/apps/') || /应用/.test(label)) return AppWindow
  if (path.startsWith('/solutions') || /solutions?|解决方案/.test(label)) return Lightbulb
  if (path.startsWith('/services') || /services?|服务/.test(label)) return Wrench
  if (path === '/resources' || /resource center|资源中心/.test(label)) return Library
  if (path === '/blog' || /blog|博客/.test(label)) return Newspaper
  if (path === '/case' || /case|案例/.test(label)) return Trophy
  if (path === '/video' || path === '/education' || /video|education|视频/.test(label))
    return PlayCircle
  if (path === '/download' || /download|下载/.test(label)) return Download
  if (path === '/ticket' || /ticket|工单/.test(label)) return LifeBuoy
  if (path === '/invoice' || /invoice|发票/.test(label)) return ReceiptText
  if (path === '/faq' || /faq|常见问题/.test(label)) return CircleHelp
  if (path === '/partner-list' || /partner list|伙伴名录/.test(label)) return UsersRound
  if (path === '/become-partner' || /become partner|成为伙伴/.test(label)) return UserPlus
  if (path === '/partner' || /overview|概述/.test(label)) return Handshake
  if (path === '/about-us' || /about|关于/.test(label)) return Building2
  if (path === '/news' || /news|新闻/.test(label)) return Newspaper
  if (path === '/events' || /events?|会议|活动/.test(label)) return CalendarDays
  if (path === '/conference' || /conference/.test(label)) return Presentation
  if (path === '/webinars' || /webinar|研讨会/.test(label)) return Presentation
  if (path === '/whitepapers' || /white paper|白皮书/.test(label)) return FileText
  if (path.startsWith('/customers') || /customers?|客户/.test(label)) return UsersRound
  if (path === '/careers' || /career|招聘/.test(label)) return BriefcaseBusiness
  if (path === '/contact-us' || /contact|联系/.test(label)) return Mail
  if (path === '/pricing' || /pricing|价格/.test(label)) return ReceiptText
  if (/cloud|org|组织/.test(label) || path === '/') return Cloud
  return Link2
}

function IconGlyph({ icon, size, strokeWidth = 1.8 }: { icon: LucideIcon; size: number; strokeWidth?: number }) {
  return createElement(icon, { size, strokeWidth, 'aria-hidden': true })
}

function NavLink({
  item,
  onNavigate,
  className = 'site-mega-link',
}: {
  item: Nav
  onNavigate?: () => void
  className?: string
}) {
  const href = item.href || '#'
  const external = isExternal(href)
  return (
    <a
      className={className}
      href={href}
      onClick={onNavigate}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
    >
      <span className="site-mega-link-icon" aria-hidden>
        <IconGlyph icon={iconFor(item)} size={16} />
      </span>
      <span className="site-mega-link-label">{item.label}</span>
      {external && <ArrowUpRight className="site-mega-link-external" size={13} aria-hidden />}
    </a>
  )
}

function GroupLinks({ items, onNavigate }: { items: Nav[]; onNavigate?: () => void }) {
  return (
    <ul className="site-mega-links">
      {items.map((item, index) =>
        item.children.length ? (
          <li className="site-mega-subgroup" key={`${item.label}-${item.href}-${index}`}>
            {item.href && item.href !== '/' ? (
              <NavLink item={item} onNavigate={onNavigate} className="site-mega-subtitle" />
            ) : (
              <strong className="site-mega-subtitle">{item.label}</strong>
            )}
            <GroupLinks items={item.children} onNavigate={onNavigate} />
          </li>
        ) : (
          <li key={`${item.label}-${item.href}-${index}`}>
            <NavLink item={item} onNavigate={onNavigate} />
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
        <NavLink item={item} onNavigate={onNavigate} className="site-mega-group-title" />
      </div>
    )
  const hasHeadingLink = item.href && item.href !== '/'
  return (
    <div className="site-mega-group">
      {hasHeadingLink ? (
        <a className="site-mega-group-title" href={item.href} onClick={onNavigate}>
          {item.label}
        </a>
      ) : item.label ? (
        <strong className="site-mega-group-title">{item.label}</strong>
      ) : null}
      <GroupLinks items={item.children} onNavigate={onNavigate} />
    </div>
  )
}

function MegaPostCard({
  item,
  card,
  onNavigate,
  actionLabel,
}: {
  item: Nav
  card: NavCard
  onNavigate?: () => void
  actionLabel: string
}) {
  const cardIcon = iconFor({ label: item.label, href: card.href || item.href })
  const external = isExternal(card.href)
  const href = card.href || '#'
  return (
    <a
      className="site-mega-post-card"
      href={href}
      onClick={onNavigate}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
    >
      <span className="site-mega-post-media">
        {card.image ? (
          <Photo src={card.image} alt="" />
        ) : (
          <span className="site-mega-post-art" aria-hidden>
            <IconGlyph icon={cardIcon} size={42} strokeWidth={1.45} />
          </span>
        )}
      </span>
      <span className="site-mega-post-body">
        <span className="site-mega-post-meta">
          <span>{card.eyebrow}</span>
          {card.meta && <span>{card.meta}</span>}
        </span>
        <strong className="site-mega-post-title">{card.title}</strong>
        {card.description && <span className="site-mega-post-desc">{card.description}</span>}
        <span className="site-mega-post-action">
          {actionLabel}
          <ArrowRight size={14} aria-hidden />
        </span>
      </span>
    </a>
  )
}

function collectLeaves(items: Nav[], result: Nav[] = []) {
  for (const item of items) {
    if (item.children.length) collectLeaves(item.children, result)
    else if (item.href) result.push(item)
  }
  return result
}

function footerLinksFor(item: Nav) {
  const groups = item.children.filter((child) => child.children.length)
  const leaves = collectLeaves(groups)
  const resourceMenu = leaves.some((leaf) =>
    ['/resources', '/customers', '/whitepapers'].includes(barePath(leaf.href)),
  )
  const targets = resourceMenu
    ? ['/resources', '/ticket', '/contact-us', '/webinars', '/whitepapers']
    : footerPriority
  const matched: Nav[] = []
  for (const target of targets) {
    const found = leaves.find(
      (leaf) => barePath(leaf.href) === target && !matched.includes(leaf),
    )
    if (found) matched.push(found)
  }
  for (const leaf of collectLeaves(groups.slice(4))) {
    if (!matched.includes(leaf)) matched.push(leaf)
  }
  return matched.slice(0, 4)
}

function columnLayout(groups: Nav[]): Nav[][] {
  if (groups.length <= 1) return groups.length ? [groups] : []
  if (groups.length === 2) return [[groups[0]], [groups[1]]]
  if (groups.length === 3) return [[groups[0]], [groups[1], groups[2]]]
  if (groups.length === 4)
    return [
      [groups[0], groups[1]],
      [groups[2], groups[3]],
    ]
  const split = Math.ceil(groups.length / 2)
  return [groups.slice(0, split), groups.slice(split)]
}

function menuColumns(item: Nav) {
  const groups = item.children.filter((child) => child.children.length)
  return columnLayout(groups.slice(0, 4))
}

function hoverDevice() {
  return typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches
}

type SiteNavProps = {
  items: Nav[]
  siteName: string
  homeHref: string
  lang: Locale
  alternate: string
  appsHref: string
  labels: {
    menu: string
    close: string
    apps: string
    selectLanguage: string
    exploreMore: string
    learnMore: string
  }
}

export function SiteNav(props: SiteNavProps) {
  const pathname = usePathname()
  return <SiteNavContent key={pathname} {...props} />
}

function SiteNavContent({
  items,
  siteName,
  homeHref,
  lang,
  alternate,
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
  const openColumns = openItem ? menuColumns(openItem) : []
  const openFooterLinks = openItem ? footerLinksFor(openItem) : []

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
            <div className="site-mega-inner">
              <div className="site-mega-grid" data-group-columns={openColumns.length}>
                {openColumns.map((groups, columnIndex) => (
                  <div className="site-mega-column" key={`column-${columnIndex}`}>
                    {groups.map((group, groupIndex) => (
                      <MegaGroup
                        key={`${group.label}-${group.href}-${groupIndex}`}
                        item={group}
                        onNavigate={closeAll}
                      />
                    ))}
                  </div>
                ))}
                {openItem.card && (
                  <div className="site-mega-card-column">
                    <MegaPostCard
                      item={openItem}
                      card={openItem.card}
                      onNavigate={closeAll}
                      actionLabel={labels.learnMore}
                    />
                  </div>
                )}
              </div>
            </div>
            {openFooterLinks.length > 0 && (
              <div className="site-mega-bottom">
                <div className="site-mega-bottom-inner">
                  <span className="site-mega-bottom-label">{labels.exploreMore}</span>
                  <div className="site-mega-bottom-links">
                    {openFooterLinks.map((link, index) => (
                      <NavLink
                        key={`${link.label}-${link.href}-${index}`}
                        item={link}
                        onNavigate={closeAll}
                        className="site-mega-bottom-link"
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}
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
                    {item.children
                      .filter((child) => child.children.length)
                      .map((group, groupIndex) => (
                        <MegaGroup
                          key={`${group.label}-${group.href}-${groupIndex}`}
                          item={group}
                          onNavigate={closeAll}
                        />
                      ))}
                    {item.card && (
                      <MegaPostCard
                        item={item}
                        card={item.card}
                        onNavigate={closeAll}
                        actionLabel={labels.learnMore}
                      />
                    )}
                    {footerLinksFor(item).length > 0 && (
                      <div className="site-mobile-quick-links">
                        <span className="site-mega-bottom-label">{labels.exploreMore}</span>
                        <div className="site-mega-bottom-links">
                          {footerLinksFor(item).map((link, linkIndex) => (
                            <NavLink
                              key={`${link.label}-${link.href}-${linkIndex}`}
                              item={link}
                              onNavigate={closeAll}
                              className="site-mega-bottom-link"
                            />
                          ))}
                        </div>
                      </div>
                    )}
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
            <LanguageSwitcher lang={lang} alternate={alternate} ariaLabel={labels.selectLanguage} />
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
