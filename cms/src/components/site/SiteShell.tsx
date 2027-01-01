import { Websoft9Logo } from '@websoft9/brand'
import { Button } from '@websoft9/ui'
import { navigation, siteSettings, type Nav } from '@/data/site'
import { type Locale, localLink, pathFor } from '@/data/routes'
import { ui } from '@/data/ui'
import { AnnouncementBar } from './AnnouncementBar'
import { LanguageSwitcher } from './LanguageSwitcher'
import { SiteNav } from './SiteNav'

function FooterColumn({ item }: { item: Nav }) {
  return (
    <div className="site-footer-column">
      {item.children.length ? (
        <>
          <strong>{item.label}</strong>
          {item.children.map((child) => (
            <a key={`${child.label}-${child.href}`} href={child.href}>
              {child.label}
            </a>
          ))}
        </>
      ) : (
        <a href={item.href}>{item.label}</a>
      )}
    </div>
  )
}

export async function SiteShell({
  lang,
  alternate,
  children,
}: {
  lang: Locale
  alternate: string
  children: React.ReactNode
}) {
  const [nav, settings] = await Promise.all([navigation(lang), siteSettings(lang)])
  const t = ui[lang]
  const home = pathFor(lang)
  const apps = pathFor(lang, 'apps')
  return (
    <div className="site-shell">
      <a className="site-skip" href="#main">
        {t.skip}
      </a>
      {settings.announcement.enabled && (
        <AnnouncementBar
          lang={lang}
          ariaLabel={t.announcement}
          label={settings.announcement.label}
          message={settings.announcement.message}
          linkLabel={settings.announcement.linkLabel}
          linkUrl={settings.announcement.linkUrl}
        />
      )}
      <header className="site-header" data-theme="dark">
        <div className="site-container site-header-inner">
          <a className="site-brand" href={home} aria-label={settings.siteName}>
            <Websoft9Logo width={152} height={38} tone="white" title={settings.siteName} />
          </a>
          <div className="site-header-actions">
            <LanguageSwitcher lang={lang} alternate={alternate} ariaLabel={t.selectLanguage} />
            <Button asChild>
              <a href={apps}>{t.apps}</a>
            </Button>
          </div>
          <SiteNav
            items={nav.main}
            siteName={settings.siteName}
            homeHref={home}
            lang={lang}
            alternate={alternate}
            appsHref={apps}
            labels={{
              menu: t.menu,
              close: t.close,
              apps: t.apps,
              selectLanguage: t.selectLanguage,
              exploreMore: t.exploreMore,
              learnMore: t.learnMore,
            }}
          />
        </div>
      </header>
      <main id="main" className="site-main">
        {children}
      </main>
      <footer className="site-footer" data-theme="dark">
        <div className="site-container">
          <div className="site-footer-grid">
            <div className="site-footer-brand">
              <a className="site-brand" href={home} aria-label={settings.siteName}>
                <Websoft9Logo width={140} height={35} tone="white" title={settings.siteName} />
              </a>
              <p>{settings.description}</p>
              {nav.right.length > 0 && (
                <nav className="site-footer-links" aria-label={t.contact}>
                  {nav.right.map((item) => (
                    <a key={`${item.label}-${item.href}`} href={item.href}>
                      {item.label}
                    </a>
                  ))}
                </nav>
              )}
            </div>
            {nav.bottom.map((item) => (
              <FooterColumn key={`${item.label}-${item.href}`} item={item} />
            ))}
          </div>
          <div className="site-footer-bottom">
            <span>© {new Date().getFullYear()} Websoft9</span>
            <nav aria-label="Legal">
              {nav.legal.map((item) => (
                <a key={`${item.label}-${item.href}`} href={localLink(lang, item.href)}>
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </footer>
    </div>
  )
}
