import { localLink, type Locale } from '@/data/routes'

export function AnnouncementBar({
  lang,
  ariaLabel,
  label,
  message,
  linkLabel,
  linkUrl,
}: {
  lang: Locale
  ariaLabel: string
  label?: string
  message?: string
  linkLabel?: string
  linkUrl?: string
}) {
  if (!label && !message) return null
  const href = localLink(lang, linkUrl)
  const content = (
    <>
      {label && <span className="site-announcement-label">{label}</span>}
      {message && <span className="site-announcement-message">{message}</span>}
      {linkLabel && (
        <span className="site-announcement-action">
          {linkLabel} <span aria-hidden="true">→</span>
        </span>
      )}
    </>
  )
  return (
    <aside className="site-announcement" data-theme="dark" aria-label={ariaLabel}>
      <div className="site-container site-announcement-inner">
        {href ? (
          <a className="site-announcement-link" href={href}>
            {content}
          </a>
        ) : (
          <div className="site-announcement-content">{content}</div>
        )}
      </div>
    </aside>
  )
}
