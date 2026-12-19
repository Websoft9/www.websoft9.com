import type { Product, Resource, Section, Service } from '@/payload-types'
import { type Locale, other, localLink, pathFor, safeURL, typePath } from '@/data/routes'
import { ui } from '@/data/ui'
import {
  navigation,
  type Nav,
  type Related,
  related,
  images,
  idOf,
  obj,
  articlePath,
  productPath,
} from '@/data/site'
import { Photo } from './Photo'
import { Markdown } from './Markdown'

export async function Shell({
  lang,
  alternate,
  children,
}: {
  lang: Locale
  alternate: string
  children: React.ReactNode
}) {
  const nav = await navigation(lang),
    t = ui[lang]
  const brand = (
    <a className="brand" href={pathFor(lang)}>
      <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden>
        <rect width="36" height="36" rx="10" fill="#3158ed" />
        <path
          d="m6 11 6 15 6-11 6 11 6-15"
          stroke="white"
          strokeWidth="3.5"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
      Websoft9
    </a>
  )
  function links(items: Nav[]) {
    return items.map(({ label, href, children }, i) => (
      <div key={i}>
        {href ? <a href={href}>{label}</a> : <strong>{label}</strong>}
        {children.length > 0 && <div>{links(children)}</div>}
      </div>
    ))
  }
  const menu = (
    <>
      {nav.main.map((n) =>
        n.children.length ? (
          <details className="dropdown" key={n.label} name="nav">
            <summary>{n.label}</summary>
            <div className="panel">{links(n.children)}</div>
          </details>
        ) : (
          <a key={n.label} href={n.href}>
            {n.label}
          </a>
        ),
      )}
      {nav.right.slice(0, 1).map((n) => (
        <a key={n.label} href={n.href}>
          {n.label}
        </a>
      ))}
    </>
  )
  return (
    <>
      <a href="#main" className="skip">
        {t.skip}
      </a>
      <header>
        <div className="wrap bar">
          {brand}
          <nav className="desktop">{menu}</nav>
          <a className="switch" href={alternate} hrefLang={other(lang)}>
            ◎ {t.language}
          </a>
          <a className="button compact" href={pathFor(lang, 'apps')}>
            {t.apps} ↗
          </a>
          <details className="mobile">
            <summary>{t.menu} ☰</summary>
            <nav>{menu}</nav>
          </details>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer>
        <div className="wrap">
          <div className="footGrid">
            <div>
              {brand}
              {links(nav.right)}
            </div>
            {links(nav.bottom)}
          </div>
          <div className="legal">
            <span>© Websoft9</span>
            {links(nav.legal)}
          </div>
        </div>
      </footer>
    </>
  )
}

export async function views(lang: Locale, refInput?: Related) {
  const [ref, files] = await Promise.all([refInput ?? related(lang), images(lang)])
  const t = ui[lang],
    url = (path: string) => pathFor(lang, path)
  const img = (raw?: string) => safeURL(files.src(raw))
  function buttons(items?: { label: string; url?: string }[]) {
    return (
      <div className="actions">
        {items?.map(({ label, url }, i) => {
          const href = localLink(lang, url)
          return href ? (
            <a key={i} href={href} className="button">
              {label} ↗
            </a>
          ) : null
        })}
      </div>
    )
  }
  function product(p: Product, i: number) {
    return (
      <a key={i} href={url(productPath(p))} className="card app">
        <Photo
          className="icon"
          src={img(files.logo(idOf(p.logoAsset)))}
          alt={p.trademark || p.key}
        />
        <div>
          <h3>{p.trademark || p.title}</h3>
          <p>{p.summary || p.title}</p>
        </div>
      </a>
    )
  }
  function article(r: Resource, i: number) {
    const kind = ref.kinds.get(idOf(r.resourceType))
    return (
      <a key={i} className="card article" href={url(articlePath(r, ref.kinds))}>
        {r.imageUrl && <Photo className="cover" src={img(r.imageUrl)} />}
        <small>
          {kind?.title}{' '}
          {r.publishedAt && new Date(r.publishedAt).toLocaleDateString(lang, { timeZone: 'UTC' })}
        </small>
        <h3>{r.title}</h3>
        <p>{r.subTitle || r.description}</p>
      </a>
    )
  }
  function service(s: Service, i: number) {
    return (
      <a key={i} className="card" href={url(`services/${s.key}`)}>
        {s.imageUrl && <Photo className="cover" src={img(s.imageUrl)} />}
        <h3>{s.title} ↗</h3>
        <p>{s.summary}</p>
      </a>
    )
  }
  function organization(id: number, i: number) {
    const o = ref.organizations.get(id)
    if (!o) return null
    return (
      <a key={i} className="partner" href={safeURL(o.websiteUrl) || undefined} title={o.title}>
        <Photo src={img(files.logo(idOf(o.logo)))} alt={o.title} />
        <span>{o.title}</span>
      </a>
    )
  }
  function feature(id: number, i: number, faq = false) {
    const f = ref.features.get(id)
    if (!f) return null
    const body = (
      <>
        {f.imageUrl && <Photo className="cover" src={img(f.imageUrl)} alt={f.title} />}
        <p>{f.subtitle}</p>
        <Markdown text={f.description} lang={lang} />
        {buttons(f.links)}
      </>
    )
    return faq ? (
      <details className="card" key={i}>
        <summary>{f.title}</summary>
        {body}
      </details>
    ) : (
      <div className="card" key={i}>
        <h3>{f.title}</h3>
        {body}
      </div>
    )
  }
  function section(s: Section, level = 0, itemsOnly = false): React.ReactNode {
    if (!s || level > 3) return null
    const kind = s.kinds?.[0],
      pricing = kind === 'Pricing' && level > 0
    const items = s.items?.map((item, i) => {
      const id = idOf(item.value)
      switch (item.relationTo) {
        case 'features':
          return feature(id, i, kind === 'FAQ')
        case 'organizations':
          return organization(id, i)
        case 'people': {
          const p = ref.people.get(id)
          return (
            p && (
              <blockquote className="card" key={i}>
                <p>{p.reviews?.join(' ')}</p>
                <strong>{p.title}</strong> · {p.role}
              </blockquote>
            )
          )
        }
        case 'resources':
          return article(ref.resources.get(id)!, i)
        case 'services':
          return service(ref.services.get(id)!, i)
        case 'products':
          return product(ref.products.get(id)!, i)
        case 'sections':
          return (
            <div key={i} className="card">
              {section(ref.sections.get(id)!, level + 1)}
            </div>
          )
      }
    })
    return (
      <section className={`${level ? 'nested' : 'band'} ${kind === 'CTA' ? 'cta' : ''}`}>
        {!itemsOnly && <h2>{s.title}</h2>}
        {!itemsOnly && s.subtitle && <Markdown text={s.subtitle} lang={lang} />}
        {pricing && (
          <div className="prices">
            {s.buttons?.map((b) => (
              <strong key={b.label}>
                {b.label === 'monthly' ? t.monthly : t.yearly} · {b.url}
              </strong>
            ))}
          </div>
        )}
        {items?.length ? (
          <div
            className={
              kind === 'FAQ'
                ? 'stack'
                : s.items.every((i) => i.relationTo === 'organizations')
                  ? 'partners'
                  : 'grid'
            }
          >
            {items}
          </div>
        ) : null}
        {!itemsOnly &&
          buttons([
            ...(s.buttons ?? []).filter((b) => kind !== 'Pricing' && b.url),
            ...(s.links ?? []),
          ])}
      </section>
    )
  }
  function hero(s: Section, home = false) {
    const logos = [
      'wordpress',
      'postgresql',
      'docker',
      'nextcloud',
      'redis',
      'gitlab',
      'n8n',
      'mysql',
    ]
      .map((k) => [...ref.products.values()].find((p) => p.key === k))
      .filter(Boolean)
      .slice(0, 6)
    return (
      <div className={`hero ${home ? 'landing' : ''}`}>
        <div className="wrap heroInner">
          <div>
            <small>WEBSOFT9 / CLOUD</small>
            <h1>{s.title}</h1>
            <p>{s.subtitle}</p>
            {buttons([...(s.buttons ?? []), ...(s.links ?? [])])}
          </div>
          {home ? (
            <div className="orbit" aria-hidden>
              <b>W9</b>
              {logos.map((p, i) => (
                <div
                  key={p.key}
                  style={{
                    transform: `rotate(${i * 60}deg) translateX(var(--radius)) rotate(${-i * 60}deg)`,
                  }}
                >
                  <Photo priority src={img(files.logo(idOf(p.logoAsset)))} alt={p.key} />
                </div>
              ))}
            </div>
          ) : s.mediaUrl && !s.mediaUrl.endsWith('.mp4') ? (
            <Photo priority className="heroPhoto" src={img(s.mediaUrl)} />
          ) : null}
        </div>
      </div>
    )
  }
  function group(title: string, nodes: React.ReactNode[]) {
    return nodes.length ? (
      <section className="band">
        <h2>{title}</h2>
        <div className="grid">{nodes}</div>
      </section>
    ) : null
  }
  function detail(p: Product) {
    const meta = [
      [t.license, obj(p.license)?.title],
      [t.operating, p.operatingSystems?.join(', ')],
      [t.technology, p.programmingLanguages?.map((v) => obj(v)?.title).join(', ')],
      [t.pricing, p.pricingModels?.map((v) => obj(v)?.title).join(', ')],
    ]
    return (
      <>
        <a href={url('apps')}>← {t.apps}</a>
        <div className="identity">
          <Photo className="icon" src={img(files.logo(idOf(p.logoAsset)))} alt={p.key} />
          <h1>{p.trademark || p.title}</h1>
        </div>
        <p className="lead">{p.summary || p.title}</p>
        {buttons([
          { label: t.website, url: p.websiteUrl },
          { label: t.source, url: p.githubUrl },
          { label: t.contact, url: '/contact-us' },
        ])}
        <div className="chips">
          {p.catalogs?.map(obj).map(
            (c, i) =>
              c && (
                <a key={i} href={url(`apps/category/${c.key}`)}>
                  {c.title}
                </a>
              ),
          )}
          {p.topics?.map(obj).map(
            (c, i) =>
              c && (
                <a key={i} href={url(`apps/tag/${c.key}`)}>
                  # {c.title}
                </a>
              ),
          )}
        </div>
        <div className="split">
          <div>
            <h2>{t.details}</h2>
            <Markdown text={p.overview} lang={lang} />
            {p.description !== p.overview && <Markdown text={p.description} lang={lang} />}
            {!!p.highlights?.length && (
              <ul>
                {p.highlights.map((v, i) => (
                  <li key={i}>{v}</li>
                ))}
              </ul>
            )}
          </div>
          <aside className="card">
            {meta.map(
              ([name, value]) =>
                value && (
                  <div key={name}>
                    <small>{name}</small>
                    <p>{value}</p>
                  </div>
                ),
            )}
            {p.distribution?.map((d) => (
              <p key={d.id}>
                {d.edition} · {d.versions?.join(', ')}
              </p>
            ))}
          </aside>
        </div>
        {!!p.screenshots?.length && (
          <>
            <h2>{t.screens}</h2>
            <div className="screens">
              {p.screenshots.map((s) => (
                <a href={img(s.url)} key={s.id}>
                  <Photo src={img(s.url)} alt={s.alt || p.title} />
                </a>
              ))}
            </div>
          </>
        )}
        {!!p.faq?.length && (
          <>
            <h2>{t.faq}</h2>
            {p.faq.map((f) => (
              <details className="card" key={f.id}>
                <summary>{f.question}</summary>
                <Markdown text={f.answer} lang={lang} />
              </details>
            ))}
          </>
        )}
        {group(
          t.related,
          p.relatedApps
            ?.map((p) => ref.products.get(idOf(p)))
            .filter(Boolean)
            .map(product) ?? [],
        )}
        {group(
          t.reading,
          [...ref.resources.values()]
            .filter((r) => r.products?.some((v) => idOf(v) === p.id))
            .slice(0, 6)
            .map(article),
        )}
      </>
    )
  }
  function resource(r: Resource) {
    const kind = ref.kinds.get(idOf(r.resourceType))
    return (
      <>
        <article>
          <a href={url(typePath(kind?.key || 'resources'))}>← {kind?.title || t.resources}</a>
          <h1>{r.title}</h1>
          <small>
            {r.publishedAt && new Date(r.publishedAt).toLocaleDateString(lang, { timeZone: 'UTC' })}{' '}
            {r.authors
              ?.map(obj)
              .map((a) => a?.title)
              .join(' · ')}
          </small>
          <p className="lead">{r.subTitle}</p>
          {r.imageUrl && <Photo src={img(r.imageUrl)} className="banner" />}
          <Markdown text={r.description} lang={lang} />
          {r.content !== r.description && (
            <>
              {lang === 'en-US' && /[一-鿿]{5}/.test(r.content || '') && (
                <p className="notice">{t.original}</p>
              )}
              <Markdown text={r.content} lang={lang} />
            </>
          )}
          {r.featureList?.map((v) => (
            <div key={v.id}>
              <h3>{v.label.split('/').pop()}</h3>
              <Markdown text={v.value} lang={lang} />
            </div>
          ))}
          {buttons([...(r.actions ?? []), { label: t.download, url: r.downloadUrl }])}
        </article>
        {group(t.features, r.features?.map((f, i) => feature(idOf(f), i)) ?? [])}
        {group(t.organization, r.customers?.map((v, i) => organization(idOf(v), i)) ?? [])}
        {group(
          t.apps,
          r.products
            ?.map((v) => ref.products.get(idOf(v)))
            .filter(Boolean)
            .map(product) ?? [],
        )}
        {group(
          t.services,
          r.services
            ?.map((v) => ref.services.get(idOf(v)))
            .filter(Boolean)
            .map(service) ?? [],
        )}
        {group(
          t.reading,
          r.relatedResources
            ?.map((v) => ref.resources.get(idOf(v)))
            .filter(Boolean)
            .map(article) ?? [],
        )}
      </>
    )
  }
  function serviceDetail(s: Service) {
    return (
      <>
        <a href={url('services')}>← {t.services}</a>
        <h1>{s.title}</h1>
        <p className="lead">{s.summary}</p>
        {buttons([{ label: t.request, url: `/demand/${s.key}` }])}
        <Markdown text={s.overview} lang={lang} />
        {s.offers?.map((o) => (
          <strong key={o.id}>
            {o.market} ·{' '}
            {new Intl.NumberFormat(lang, { style: 'currency', currency: o.currency }).format(
              o.amount,
            )}
          </strong>
        ))}
        {[s.tasks, s.values].map((rows, i) =>
          rows?.length ? (
            <section key={i}>
              <h2>{i ? t.benefits : t.tasks}</h2>
              <div className="grid">
                {rows.map((r) => (
                  <div key={r.id} className="card">
                    <h3>{r.label.split('/').pop()}</h3>
                    <Markdown text={r.value} lang={lang} />
                  </div>
                ))}
              </div>
            </section>
          ) : null,
        )}
        {s.buyRemark && (
          <>
            <h2>{t.notes}</h2>
            <Markdown text={s.buyRemark} lang={lang} />
          </>
        )}
        {group(
          t.cases,
          s.cases
            ?.map((v) => ref.resources.get(idOf(v)))
            .filter(Boolean)
            .map(article) ?? [],
        )}
        {group(
          t.apps,
          s.products
            ?.map((v) => ref.products.get(idOf(v)))
            .filter(Boolean)
            .map(product) ?? [],
        )}
      </>
    )
  }
  return {
    article,
    product,
    service,
    organization,
    section,
    hero,
    detail,
    resource,
    serviceDetail,
    ref,
  }
}
