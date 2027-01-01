'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { Check, ChevronDown, Globe } from 'lucide-react'
import { localeNames, locales, routeCode, type Locale } from '@/data/routes'

export function LanguageSwitcher({
  lang,
  alternate,
  ariaLabel,
}: {
  lang: Locale
  alternate: string
  ariaLabel: string
}) {
  const [open, setOpen] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const menuId = `${useId().replace(/[^a-zA-Z0-9_-]/g, '')}-language`

  useEffect(() => {
    if (!open) return
    function onPointerDown(event: PointerEvent) {
      if (!(event.target instanceof Node)) return
      if (rootRef.current?.contains(event.target)) return
      setOpen(false)
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      setOpen(false)
      triggerRef.current?.focus()
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <div className="site-language" ref={rootRef}>
      <button
        ref={triggerRef}
        type="button"
        className="site-language-trigger"
        aria-label={`${ariaLabel}: ${localeNames[lang]}`}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => setOpen((value) => !value)}
      >
        <Globe size={18} aria-hidden />
        <ChevronDown className="site-language-chevron" size={14} aria-hidden />
      </button>
      {open && (
        <div className="site-language-menu" id={menuId} role="menu" aria-label={ariaLabel}>
          {locales.map((locale) =>
            locale === lang ? (
              <span
                className="site-language-option site-language-option-current"
                role="menuitemradio"
                aria-checked="true"
                key={locale}
              >
                <span>{localeNames[locale]}</span>
                <Check size={16} aria-hidden />
              </span>
            ) : (
              <a
                className="site-language-option"
                role="menuitemradio"
                aria-checked="false"
                href={alternate}
                hrefLang={routeCode(locale)}
                key={locale}
                onClick={() => setOpen(false)}
              >
                <span>{localeNames[locale]}</span>
              </a>
            ),
          )}
        </div>
      )}
    </div>
  )
}
