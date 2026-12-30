import { Button } from '@websoft9/ui'

export function PageHero({
  kicker,
  title,
  description,
  action,
  secondary,
  children,
}: {
  kicker: string
  title: string
  description: string
  action?: { label: string; href: string }
  secondary?: { label: string; href: string }
  children?: React.ReactNode
}) {
  return (
    <section className="site-page-hero" data-theme="dark" aria-labelledby="page-title">
      <div className="site-container site-page-hero-inner">
        <p className="site-kicker">{kicker}</p>
        <h1 id="page-title">{title}</h1>
        <p className="site-lead">{description}</p>
        {(action || secondary) && (
          <div className="site-hero-actions">
            {action && (
              <Button asChild>
                <a href={action.href}>{action.label}</a>
              </Button>
            )}
            {secondary && (
              <Button asChild variant="outline">
                <a href={secondary.href}>{secondary.label}</a>
              </Button>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  )
}
