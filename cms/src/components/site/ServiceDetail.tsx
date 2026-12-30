import { Button } from '@websoft9/ui'
import type { Config } from '@/payload-types'
import { pathFor, type Locale } from '@/data/routes'
import { idOf, images, relatedForService } from '@/data/site'
import { ui } from '@/data/ui'
import { AppCard, ResourceCard } from './Cards'
import { Markdown } from './Markdown'

export async function ServiceDetail({
  lang,
  service,
}: {
  lang: Locale
  service: Config['collections']['services']
}) {
  const [ref, files] = await Promise.all([relatedForService(lang, service), images(lang)])
  const t = ui[lang]
  const cases = (service.cases ?? [])
    .map((value) => ref.resources.get(idOf(value)))
    .filter((value): value is NonNullable<typeof value> => !!value)
  const products = (service.products ?? [])
    .map((value) => ref.products.get(idOf(value)))
    .filter((value): value is NonNullable<typeof value> => !!value)
  return (
    <div className="site-section">
      <div className="site-container site-detail">
        <nav className="site-pills" aria-label={t.services}>
          <a className="site-pill" href={pathFor(lang, 'services')}>
            ← {t.services}
          </a>
        </nav>
        <div className="site-detail-copy">
          <h1>{service.title}</h1>
          <p className="site-lead">{service.summary}</p>
          <div className="site-hero-actions">
            <Button asChild>
              <a href={pathFor(lang, `demand/${service.key}`)}>{t.request}</a>
            </Button>
          </div>
        </div>
        <div className="site-detail-layout">
          <div className="site-detail-main">
            <Markdown text={service.overview} lang={lang} />
            {[service.tasks, service.values].map((rows, index) =>
              rows?.length ? (
                <section className="site-block" key={index}>
                  <h2>{index ? t.benefits : t.tasks}</h2>
                  <div className="site-grid">
                    {rows.map((row) => (
                      <article className="site-card" key={row.id}>
                        <h3>{row.label.split('/').pop()}</h3>
                        <Markdown text={row.value} lang={lang} />
                      </article>
                    ))}
                  </div>
                </section>
              ) : null,
            )}
            {service.buyRemark && (
              <section className="site-block">
                <h2>{t.notes}</h2>
                <Markdown text={service.buyRemark} lang={lang} />
              </section>
            )}
          </div>
          {!!service.offers?.length && (
            <aside className="site-detail-side">
              <h2>{t.pricing}</h2>
              <div className="site-offer-list">
                {service.offers.map((offer) => (
                  <span className="site-offer" key={offer.id}>
                    {offer.market} ·{' '}
                    {new Intl.NumberFormat(lang, {
                      style: 'currency',
                      currency: offer.currency,
                    }).format(offer.amount)}
                  </span>
                ))}
              </div>
            </aside>
          )}
        </div>
        {cases.length > 0 && (
          <section className="site-block">
            <h2>{t.cases}</h2>
            <div className="site-grid">
              {cases.map((resource) => (
                <ResourceCard
                  key={resource.id}
                  resource={resource}
                  kinds={ref.kinds}
                  files={files}
                  lang={lang}
                />
              ))}
            </div>
          </section>
        )}
        {products.length > 0 && (
          <section className="site-block">
            <h2>{t.apps}</h2>
            <div className="site-grid">
              {products.map((product) => (
                <AppCard key={product.id} product={product} files={files} lang={lang} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
