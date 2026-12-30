import { notFound } from 'next/navigation'
import { Button, Input, Select } from '@websoft9/ui'
import { images, productList } from '@/data/site'
import { type Locale, pathFor } from '@/data/routes'
import { ui } from '@/data/ui'
import { AppCard, Pagination } from './Cards'

export async function AppsListing({
  lang,
  path,
  category = '',
  tag = '',
  q = '',
  page = 1,
  kicker,
  title,
  description,
  showFilters = true,
}: {
  lang: Locale
  path: string
  category?: string
  tag?: string
  q?: string
  page?: number
  kicker: string
  title: string
  description: string
  showFilters?: boolean
}) {
  const [data, files] = await Promise.all([
    productList(lang, category, tag, q),
    images(lang),
  ])
  if (!data) notFound()
  const t = ui[lang]
  const limit = 24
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
  return (
    <>
      <section className="site-page-hero" data-theme="dark">
        <div className="site-container site-page-hero-inner">
          <p className="site-kicker">{kicker}</p>
          <h1>{title}</h1>
          <p className="site-lead">{description}</p>
        </div>
      </section>
      <section className="site-section">
        <div className="site-container">
          <form
            className={`site-filters${showFilters ? '' : ' site-filters-resource'}`}
            action={action}
            method="get"
          >
            <div className="site-filter-field">
              <label htmlFor="apps-search">{t.search}</label>
              <Input id="apps-search" type="search" name="q" defaultValue={q} placeholder={t.placeholder} />
            </div>
            {showFilters && (
              <>
                <div className="site-filter-field">
                  <label htmlFor="apps-category">{t.category}</label>
                  <Select id="apps-category" name="category" defaultValue={category}>
                    <option value="">
                      {t.category} · {t.all}
                    </option>
                    {data.cats.map((item) => (
                      <option key={item.id} value={item.key}>
                        {item.title}
                      </option>
                    ))}
                  </Select>
                </div>
                <div className="site-filter-field">
                  <label htmlFor="apps-tag">{t.tag}</label>
                  <Select id="apps-tag" name="tag" defaultValue={tag}>
                    <option value="">
                      {t.tag} · {t.all}
                    </option>
                    {data.topics.map((item) => (
                      <option key={item.id} value={item.key}>
                        {item.title}
                      </option>
                    ))}
                  </Select>
                </div>
              </>
            )}
            <div className="site-filter-actions">
              <Button type="submit">{t.search}</Button>
              <a className="site-link" href={pathFor(lang, 'apps')}>
                {t.clear}
              </a>
            </div>
          </form>
          <p className="site-result">
            {title} · {data.filtered.length} {t.results}
          </p>
          {data.filtered.length ? (
            <div className="site-grid">
              {data.filtered.slice(start, start + limit).map((product) => (
                <AppCard key={product.id} product={product} files={files} lang={lang} />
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
