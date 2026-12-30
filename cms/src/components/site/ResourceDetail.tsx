import { Button } from '@websoft9/ui'
import type { Resource } from '@/payload-types'
import { localLink, pathFor, safeURL, type Locale, typePath } from '@/data/routes'
import { idOf, images, obj, relatedForResource } from '@/data/site'
import { ui } from '@/data/ui'
import { AppCard, FeatureCard, OrganizationCard, ResourceCard, ServiceCard } from './Cards'
import { Photo } from './Media'
import { Markdown } from './Markdown'

export async function ResourceDetail({
  lang,
  resource,
}: {
  lang: Locale
  resource: Resource
}) {
  const [ref, files] = await Promise.all([relatedForResource(lang, resource), images(lang)])
  const t = ui[lang]
  const img = (raw?: string | null) => safeURL(files.src(raw))
  const kind = ref.kinds.get(idOf(resource.resourceType))
  const actions = [...(resource.actions ?? []), { label: t.download, url: resource.downloadUrl }].filter(
    (action) => localLink(lang, action.url),
  )
  const features = (resource.features ?? [])
    .map((value) => ref.features.get(idOf(value)))
    .filter((value): value is NonNullable<typeof value> => !!value)
  const organizations = (resource.customers ?? [])
    .map((value) => ref.organizations.get(idOf(value)))
    .filter((value): value is NonNullable<typeof value> => !!value)
  const products = (resource.products ?? [])
    .map((value) => ref.products.get(idOf(value)))
    .filter((value): value is NonNullable<typeof value> => !!value)
  const services = (resource.services ?? [])
    .map((value) => ref.services.get(idOf(value)))
    .filter((value): value is NonNullable<typeof value> => !!value)
  const related = (resource.relatedResources ?? [])
    .map((value) => ref.resources.get(idOf(value)))
    .filter((value): value is NonNullable<typeof value> => !!value)
  const authors = resource.authors
    ?.map(obj)
    .map((author) => author?.title)
    .filter(Boolean)
    .join(' · ')
  return (
    <div className="site-section">
      <div className="site-container site-detail">
        <nav className="site-pills" aria-label={t.resources}>
          <a className="site-pill" href={pathFor(lang, typePath(kind?.key || 'resources'))}>
            ← {kind?.title || t.resources}
          </a>
        </nav>
        <article className="site-article">
          <div className="site-article-head">
            <h1>{resource.title}</h1>
            <div className="site-article-meta">
              {resource.publishedAt && (
                <span>
                  {new Date(resource.publishedAt).toLocaleDateString(lang, {
                    timeZone: 'UTC',
                  })}
                </span>
              )}
              {authors && <span> · {authors}</span>}
            </div>
            {resource.subTitle && <p className="site-lead">{resource.subTitle}</p>}
            {resource.imageUrl && (
              <Photo className="site-banner" src={img(resource.imageUrl)} alt={resource.title} />
            )}
          </div>
          <Markdown text={resource.description} lang={lang} />
          {resource.content !== resource.description && (
            <>
              {lang === 'en-US' && /[一-鿿]{5}/.test(resource.content || '') && (
                <p className="site-notice">{t.original}</p>
              )}
              <Markdown text={resource.content} lang={lang} />
            </>
          )}
          {resource.featureList?.map((item) => (
            <section className="site-block" key={item.id}>
              <h2>{item.label.split('/').pop()}</h2>
              <Markdown text={item.value} lang={lang} />
            </section>
          ))}
          {actions.length > 0 && (
            <div className="site-hero-actions">
              {actions.map((action, index) => (
                <Button key={`${action.label}-${index}`} asChild variant={index === 0 ? 'primary' : 'outline'}>
                  <a href={localLink(lang, action.url)}>{action.label}</a>
                </Button>
              ))}
            </div>
          )}
        </article>

        {features.length > 0 && (
          <section className="site-block">
            <h2>{t.features}</h2>
            <div className="site-grid">
              {features.map((feature) => (
                <FeatureCard key={feature.id} feature={feature} files={files} lang={lang} />
              ))}
            </div>
          </section>
        )}
        {organizations.length > 0 && (
          <section className="site-block">
            <h2>{t.organization}</h2>
            <div className="site-partner-grid">
              {organizations.map((organization) => (
                <OrganizationCard key={organization.id} organization={organization} files={files} />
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
        {services.length > 0 && (
          <section className="site-block">
            <h2>{t.services}</h2>
            <div className="site-grid">
              {services.map((service) => (
                <ServiceCard key={service.id} service={service} files={files} lang={lang} />
              ))}
            </div>
          </section>
        )}
        {related.length > 0 && (
          <section className="site-block">
            <h2>{t.reading}</h2>
            <div className="site-grid">
              {related.map((item) => (
                <ResourceCard
                  key={item.id}
                  resource={item}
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
