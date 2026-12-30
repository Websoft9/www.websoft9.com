import { Button } from '@websoft9/ui'
import type { Product } from '@/payload-types'
import { localLink, pathFor, safeURL, type Locale } from '@/data/routes'
import { idOf, images, obj, relatedForProduct } from '@/data/site'
import { ui } from '@/data/ui'
import { AppCard, ResourceCard } from './Cards'
import { Photo } from './Media'
import { Markdown } from './Markdown'

export async function ProductDetail({
  lang,
  product,
}: {
  lang: Locale
  product: Product
}) {
  const [ref, files] = await Promise.all([relatedForProduct(lang, product), images(lang)])
  const t = ui[lang]
  const img = (raw?: string | null) => safeURL(files.src(raw))
  const logo = (id?: number) => files.logo(id)
  const meta = [
    [t.license, obj(product.license)?.title],
    [t.operating, product.operatingSystems?.join(', ')],
    [t.technology, product.programmingLanguages?.map((value) => obj(value)?.title).join(', ')],
    [t.pricing, product.pricingModels?.map((value) => obj(value)?.title).join(', ')],
  ]
  const actions = [
    { label: t.website, url: product.websiteUrl },
    { label: t.source, url: product.githubUrl },
    { label: t.contact, url: '/contact-us' },
  ].filter((action) => localLink(lang, action.url))
  const relatedApps = (product.relatedApps ?? [])
    .map((value) => ref.products.get(idOf(value)))
    .filter((value): value is NonNullable<typeof value> => !!value)
  const relatedResources = [...ref.resources.values()]
    .filter((resource) => resource.products?.some((value) => idOf(value) === product.id))
    .slice(0, 6)
  return (
    <div className="site-section">
      <div className="site-container site-detail">
        <nav className="site-pills" aria-label={t.apps}>
          <a className="site-pill" href={pathFor(lang, 'apps')}>
            ← {t.apps}
          </a>
          {product.catalogs?.map(obj).map(
            (catalog, index) =>
              catalog && (
                <a
                  className="site-pill"
                  key={`catalog-${index}`}
                  href={pathFor(lang, `apps/category/${catalog.key}`)}
                >
                  {catalog.title}
                </a>
              ),
          )}
          {product.topics?.map(obj).map(
            (topic, index) =>
              topic && (
                <a
                  className="site-pill"
                  key={`topic-${index}`}
                  href={pathFor(lang, `apps/tag/${topic.key}`)}
                >
                  # {topic.title}
                </a>
              ),
          )}
        </nav>
        <div className="site-detail-header">
          <Photo
            className="site-detail-logo"
            src={img(logo(idOf(product.logoAsset)))}
            alt={product.trademark || product.key}
          />
          <div className="site-detail-copy">
            <h1>{product.trademark || product.title}</h1>
            <p className="site-lead">{product.summary || product.title}</p>
            {actions.length > 0 && (
              <div className="site-hero-actions">
                {actions.map((action, index) => (
                  <Button
                    key={action.label}
                    asChild
                    variant={index === 0 ? 'primary' : 'outline'}
                  >
                    <a href={localLink(lang, action.url)}>{action.label}</a>
                  </Button>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className="site-detail-layout">
          <div className="site-detail-main">
            <section className="site-block">
              <h2>{t.details}</h2>
              <Markdown text={product.overview} lang={lang} />
              {product.description !== product.overview && (
                <Markdown text={product.description} lang={lang} />
              )}
              {!!product.highlights?.length && (
                <div className="site-prose">
                  <ul>
                    {product.highlights.map((item, index) => (
                      <li key={index}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}
            </section>
            {!!product.screenshots?.length && (
              <section className="site-block">
                <h2>{t.screens}</h2>
                <div className="site-screens">
                  {product.screenshots.map((screenshot) => (
                    <a href={img(screenshot.url)} key={screenshot.id}>
                      <Photo
                        src={img(screenshot.url)}
                        alt={screenshot.alt || product.title}
                      />
                    </a>
                  ))}
                </div>
              </section>
            )}
            {!!product.faq?.length && (
              <section className="site-block">
                <h2>{t.faq}</h2>
                <div className="site-faq-stack">
                  {product.faq.map((item) => (
                    <details className="site-faq" key={item.id}>
                      <summary>{item.question}</summary>
                      <Markdown text={item.answer} lang={lang} />
                    </details>
                  ))}
                </div>
              </section>
            )}
          </div>
          <aside className="site-detail-side">
            <h2>{t.overview}</h2>
            <div className="site-detail-meta">
              {meta.map(
                ([name, value]) =>
                  value && (
                    <div key={name}>
                      <small>{name}</small>
                      <p>{value}</p>
                    </div>
                  ),
              )}
              {product.distribution?.map((item) => (
                <div key={item.id}>
                  <small>{item.edition}</small>
                  <p>{item.versions?.join(', ')}</p>
                </div>
              ))}
            </div>
          </aside>
        </div>
        {relatedApps.length > 0 && (
          <section className="site-block">
            <h2>{t.related}</h2>
            <div className="site-grid">
              {relatedApps.map((item) => (
                <AppCard key={item.id} product={item} files={files} lang={lang} />
              ))}
            </div>
          </section>
        )}
        {relatedResources.length > 0 && (
          <section className="site-block">
            <h2>{t.reading}</h2>
            <div className="site-grid">
              {relatedResources.map((resource) => (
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
      </div>
    </div>
  )
}
