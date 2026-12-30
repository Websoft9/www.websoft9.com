import { Button } from '@websoft9/ui'
import { type Locale, localLink, pathFor, safeURL, typePath } from '@/data/routes'
import { idOf, type ImageFiles, productPath } from '@/data/site'
import { ui } from '@/data/ui'
import { Photo } from './Media'
import { Markdown } from './Markdown'

type ProductCardItem = {
  id: number
  key: string
  title: string
  trademark?: string | null
  routeSlug?: string | null
  summary?: string | null
  logoAsset?: number | { id: number } | null
}

type ResourceCardItem = {
  id: number
  slug: string
  routeSlug?: string | null
  resourceType?: number | { id: number } | null
  title: string
  subTitle?: string | null
  description?: string | null
  imageUrl?: string | null
  publishedAt?: string | null
}

type ServiceCardItem = {
  id: number
  key: string
  title: string
  summary?: string | null
  imageUrl?: string | null
}

type OrganizationCardItem = {
  id: number
  title: string
  logo?: number | { id: number } | null
  websiteUrl?: string | null
}

export type FeatureCardItem = {
  id: number
  key?: string | null
  title: string
  subtitle?: string | null
  description?: string | null
  imageUrl?: string | null
  links?: { label: string; url?: string | null }[] | null
}

type KindMap = Map<number, { id: number; key: string; title: string }>

const imageSrc = (files: ImageFiles, raw?: string | null) => safeURL(files.src(raw))
const logoSrc = (files: ImageFiles, id?: number) => files.logo(id)

export function AppCard({
  product,
  files,
  lang,
}: {
  product: ProductCardItem
  files: ImageFiles
  lang: Locale
}) {
  const name = product.trademark || product.title
  return (
    <a
      className="site-card site-app-card"
      data-card="app"
      href={pathFor(lang, productPath(product))}
    >
      <div className="site-app-card-head">
        <Photo
          className="site-app-icon"
          src={imageSrc(files, logoSrc(files, idOf(product.logoAsset)))}
          alt={name}
        />
        <h3>{name}</h3>
      </div>
      <p>{product.summary || product.title}</p>
      <span className="site-card-action">{ui[lang].details} →</span>
    </a>
  )
}

export function ResourceCard({
  resource,
  kinds,
  files,
  lang,
}: {
  resource: ResourceCardItem
  kinds: KindMap
  files: ImageFiles
  lang: Locale
}) {
  const kind = kinds.get(idOf(resource.resourceType))
  return (
    <a
      className="site-card"
      data-card="resource"
      href={pathFor(
        lang,
        `${typePath(kind?.key || 'resources')}/${encodeURIComponent(resource.routeSlug || resource.slug)}`,
      )}
    >
      {resource.imageUrl && (
        <Photo
          className="site-card-cover"
          src={imageSrc(files, resource.imageUrl)}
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
      <span className="site-card-action">{ui[lang].more} →</span>
    </a>
  )
}

export function ServiceCard({
  service,
  files,
  lang,
}: {
  service: ServiceCardItem
  files: ImageFiles
  lang: Locale
}) {
  return (
    <a className="site-card" data-card="service" href={pathFor(lang, `services/${service.key}`)}>
      {service.imageUrl && (
        <Photo
          className="site-card-cover"
          src={imageSrc(files, service.imageUrl)}
          alt={service.title}
        />
      )}
      <h3>{service.title}</h3>
      <p>{service.summary}</p>
      <span className="site-card-action">{ui[lang].more} →</span>
    </a>
  )
}

export function OrganizationCard({
  organization,
  files,
}: {
  organization: OrganizationCardItem
  files: ImageFiles
}) {
  const href = safeURL(organization.websiteUrl) || undefined
  return (
    <a className="site-partner-card" href={href} title={organization.title}>
      <Photo
        src={imageSrc(files, logoSrc(files, idOf(organization.logo)))}
        alt={organization.title}
      />
      <span>{organization.title}</span>
    </a>
  )
}

export async function FeatureCard({
  feature,
  files,
  lang,
  faq = false,
}: {
  feature: FeatureCardItem
  files: ImageFiles
  lang: Locale
  faq?: boolean
}) {
  const body = (
    <>
      {feature.imageUrl && (
        <Photo
          className="site-card-cover"
          src={imageSrc(files, feature.imageUrl)}
          alt={feature.title}
        />
      )}
      {feature.subtitle && <p>{feature.subtitle}</p>}
      <Markdown text={feature.description || undefined} lang={lang} />
      {feature.links?.length ? (
        <div className="site-card-actions">
          {feature.links.map((link, index) => {
            const href = localLink(lang, link.url)
            return href ? (
              <a className="site-link" key={`${link.label}-${index}`} href={href}>
                {link.label} →
              </a>
            ) : null
          })}
        </div>
      ) : null}
    </>
  )
  if (faq)
    return (
      <details className="site-faq" data-card="feature">
        <summary>{feature.title}</summary>
        {body}
      </details>
    )
  return (
    <article className="site-card" data-card="feature">
      <h3>{feature.title}</h3>
      {body}
    </article>
  )
}

export function PillLink({
  href,
  children,
  active = false,
}: {
  href: string
  children: React.ReactNode
  active?: boolean
}) {
  return (
    <a className="site-pill" href={href} aria-current={active ? 'page' : undefined}>
      {children}
    </a>
  )
}

export function PageActions({ links }: { links: { label: string; href: string }[] }) {
  return (
    <div className="site-hero-actions">
      {links.map((link, index) => (
        <Button key={`${link.label}-${index}`} asChild variant={index === 0 ? 'primary' : 'outline'}>
          <a href={link.href}>{link.label}</a>
        </Button>
      ))}
    </div>
  )
}

export function Pagination({
  page,
  total,
  link,
  labels,
}: {
  page: number
  total: number
  link: (page: number) => string
  labels: { prev: string; next: string }
}) {
  if (total <= 1) return null
  return (
    <nav className="site-pager" aria-label="Pagination">
      {page > 1 && <a href={link(page - 1)}>← {labels.prev}</a>}
      <strong>
        {page} / {total}
      </strong>
      {page < total && <a href={link(page + 1)}>{labels.next} →</a>}
    </nav>
  )
}
