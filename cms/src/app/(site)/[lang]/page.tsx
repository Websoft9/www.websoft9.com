import type { Metadata } from 'next'
import { Button } from '@websoft9/ui'
import { SiteShell } from '@/components/site/SiteShell'
import { resolveLocale } from '@/components/site/route-utils'
import { Photo } from '@/components/site/Media'
import { articlePath, homepage, idOf, images, productPath, siteSettings } from '@/data/site'
import { localLink, other, pathFor, safeURL } from '@/data/routes'
import { ui } from '@/data/ui'

type Props = { params: Promise<{ lang: string }> }

async function resolve(props: Props) {
  const { lang: code } = await props.params
  return resolveLocale(code)
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const lang = await resolve(props)
  const [content, settings] = await Promise.all([homepage(lang), siteSettings(lang)])
  const origin = process.env.SITE_URL
  const canonical = pathFor(lang)
  return {
    title: `${settings.defaultSeoTitle || content.hero.title} | Websoft9`,
    description: (settings.defaultSeoDescription || content.hero.description).slice(0, 165),
    ...(origin
      ? {
          metadataBase: new URL(origin),
          alternates: {
            canonical,
            languages: {
              [lang]: canonical,
              [other(lang)]: pathFor(other(lang)),
            },
          },
        }
      : {}),
  }
}

export default async function HomePage(props: Props) {
  const lang = await resolve(props)
  const [content, files] = await Promise.all([homepage(lang), images(lang)])
  const t = ui[lang]
  const href = (value: string) => localLink(lang, value) || pathFor(lang)
  const image = (value?: string | null) => safeURL(files.src(value))
  const logo = (id?: number) => files.logo(id)
  const previewProducts = content.products.slice(0, 6)

  return (
    <SiteShell lang={lang} alternate={pathFor(other(lang))}>
      <section className="site-hero" data-theme="dark" aria-labelledby="home-title">
        <div className="site-container site-hero-grid">
          <div className="site-hero-copy">
            <p className="site-kicker">{content.hero.eyebrow}</p>
            <h1 id="home-title">{content.hero.title}</h1>
            <p className="site-lead">{content.hero.description}</p>
            <div className="site-hero-actions">
              <Button asChild>
                <a href={href(content.hero.primary.url)}>{content.hero.primary.label}</a>
              </Button>
              {content.hero.secondary.label && content.hero.secondary.url && (
                <Button asChild variant="outline">
                  <a href={href(content.hero.secondary.url)}>{content.hero.secondary.label}</a>
                </Button>
              )}
            </div>
          </div>
          <div className="site-preview" data-w9="product">
            <div className="site-preview-head">
              <span>Websoft9</span>
              <span>{t.apps}</span>
            </div>
            <div className="site-preview-grid">
              {previewProducts.map((product) => (
                <a
                  className="site-preview-app"
                  href={href(productPath(product))}
                  key={product.id}
                >
                  <Photo
                    className="site-app-icon"
                    src={image(logo(idOf(product.logoAsset)))}
                    alt={product.trademark || product.title}
                  />
                  <span>{product.trademark || product.title}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="site-section" aria-labelledby="capabilities-title">
        <div className="site-container">
          <div className="site-section-head">
            <h2 className="site-title" id="capabilities-title">
              {content.capabilitiesTitle}
            </h2>
            <p>{content.capabilitiesDescription}</p>
          </div>
          <div className="site-steps">
            {content.capabilities.map((item, index) => (
              <div className="site-step" key={`${item.title}-${index}`}>
                <span className="site-step-number" aria-hidden>
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section site-section-wash" aria-labelledby="apps-title">
        <div className="site-container">
          <div className="site-section-head">
            <h2 className="site-title" id="apps-title">
              {content.featuredTitle}
            </h2>
            <p>{content.featuredDescription}</p>
          </div>
          <div className="site-directory">
            {content.products.map((product) => (
              <a
                className="site-directory-item"
                href={href(productPath(product))}
                key={product.id}
              >
                <Photo
                  className="site-app-icon"
                  src={image(logo(idOf(product.logoAsset)))}
                  alt={product.trademark || product.title}
                />
                <div>
                  <h3>{product.trademark || product.title}</h3>
                  <p>{product.summary || product.title}</p>
                  <span className="site-directory-meta">{t.product}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {content.services.length > 0 && (
        <section className="site-section" aria-labelledby="services-title">
          <div className="site-container">
            <div className="site-section-head">
              <h2 className="site-title" id="services-title">
                {content.servicesTitle}
              </h2>
              <p>{content.servicesDescription}</p>
            </div>
            <div className="site-grid">
              {content.services.map((service) => (
                <a className="site-card" href={href(`services/${service.key}`)} key={service.id}>
                  {service.imageUrl && (
                    <Photo
                      className="site-card-cover"
                      src={image(service.imageUrl)}
                      alt={service.title}
                    />
                  )}
                  <h3>{service.title}</h3>
                  <p>{service.summary}</p>
                  <span className="site-card-action">{t.more} →</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {content.resources.length > 0 && (
        <section className="site-section" aria-labelledby="resources-title">
          <div className="site-container">
            <div className="site-section-head">
              <h2 className="site-title" id="resources-title">
                {content.resourcesTitle}
              </h2>
              <p>{content.resourcesDescription}</p>
            </div>
            <div className="site-grid">
              {content.resources.map((resource) => {
                const kind = content.kinds.get(idOf(resource.resourceType))
                return (
                  <a
                    className="site-card"
                    href={href(articlePath(resource, content.kinds))}
                    key={resource.id}
                  >
                    {resource.imageUrl && (
                      <Photo
                        className="site-card-cover"
                        src={image(resource.imageUrl)}
                        alt={resource.title}
                      />
                    )}
                    <span className="site-card-meta">
                      {kind?.title}
                      {resource.publishedAt
                        ? ` · ${new Date(resource.publishedAt).toLocaleDateString(lang, {
                            timeZone: 'UTC',
                          })}`
                        : ''}
                    </span>
                    <h3>{resource.title}</h3>
                    <p>{resource.subTitle || resource.description}</p>
                    <span className="site-card-action">{t.more} →</span>
                  </a>
                )
              })}
            </div>
          </div>
        </section>
      )}

      <section className="site-section-wash">
        <div className="site-container site-cta">
          <div>
            <h2>{content.cta.title}</h2>
            <p>{content.cta.description}</p>
          </div>
          <Button asChild>
            <a href={href(content.cta.primary.url)}>{content.cta.primary.label}</a>
          </Button>
        </div>
      </section>
    </SiteShell>
  )
}
