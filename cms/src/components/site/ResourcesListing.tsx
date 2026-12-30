import { notFound } from 'next/navigation'
import { Button, Input } from '@websoft9/ui'
import { images, resourceList } from '@/data/site'
import { type Locale, pathFor, typePath } from '@/data/routes'
import { ui } from '@/data/ui'
import { Pagination, PillLink, ResourceCard } from './Cards'

export async function ResourcesListing({
  lang,
  path,
  type = 'resources',
  q = '',
  page = 1,
  title,
  description,
  kicker,
}: {
  lang: Locale
  path: string
  type?: string
  q?: string
  page?: number
  title?: string
  description?: string
  kicker?: string
}) {
  const [data, files] = await Promise.all([resourceList(lang, type, q), images(lang)])
  if (!data) notFound()
  const t = ui[lang]
  const limit = 12
  const total = Math.max(1, Math.ceil(data.filtered.length / limit))
  if (page > total) notFound()
  const start = (page - 1) * limit
  const action = pathFor(lang, path)
  const pageLink = (next: number) => {
    const query = new URLSearchParams()
    if (q) query.set('q', q)
    if (next > 1) query.set('page', String(next))
    const value = query.toString()
    return action + (value ? `?${value}` : '')
  }
  const heading = title || data.current?.title || t.resources
  return (
    <>
      <section className="site-page-hero" data-theme="dark">
        <div className="site-container site-page-hero-inner">
          <p className="site-kicker">{kicker || t.resources}</p>
          <h1>{heading}</h1>
          <p className="site-lead">{description || data.current?.title || t.resources}</p>
        </div>
      </section>
      <section className="site-section">
        <div className="site-container">
          <nav className="site-pills" aria-label={t.category}>
            <PillLink href={pathFor(lang, 'resources')} active={path === 'resources'}>
              {t.all}
            </PillLink>
            {[...data.kinds.values()].map((kind) => (
              <PillLink
                key={kind.id}
                href={pathFor(lang, typePath(kind.key))}
                active={data.current?.id === kind.id}
              >
                {kind.title}
              </PillLink>
            ))}
          </nav>
          <form
            className="site-filters site-filters-resource"
            action={action}
            method="get"
            style={{ marginTop: 'var(--w9-space-lg)' }}
          >
            <div className="site-filter-field">
              <label htmlFor="resources-search">{t.search}</label>
              <Input
                id="resources-search"
                type="search"
                name="q"
                defaultValue={q}
                placeholder={t.find}
              />
            </div>
            <div className="site-filter-actions">
              <Button type="submit">{t.search}</Button>
              <a className="site-link" href={pathFor(lang, path)}>
                {t.clear}
              </a>
            </div>
          </form>
          <p className="site-result">
            {heading} · {data.filtered.length} {t.results}
          </p>
          {data.filtered.length ? (
            <div className="site-grid">
              {data.filtered.slice(start, start + limit).map((resource) => (
                <ResourceCard
                  key={resource.id}
                  resource={resource}
                  kinds={data.kinds}
                  files={files}
                  lang={lang}
                />
              ))}
            </div>
          ) : (
            <p>{t.empty}</p>
          )}
          <Pagination page={page} total={total} link={pageLink} labels={{ prev: t.prev, next: t.next }} />
        </div>
      </section>
    </>
  )
}
