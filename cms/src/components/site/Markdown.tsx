import { fromMarkdown } from 'mdast-util-from-markdown'
import type { RootContent } from 'mdast'
import { createElement, Fragment } from 'react'
import { localLink, safeURL, type Locale } from '@/data/routes'
import { images } from '@/data/site'
import { Photo } from './Media'

// Render the Markdown tree directly. Raw HTML in legacy submissions is never injected.
export async function Markdown({ text, lang }: { text?: string; lang: Locale }) {
  if (!text) return null
  const files = await images(lang)
  function render(node: RootContent, i: number): React.ReactNode {
    const children = 'children' in node ? node.children.map(render) : null
    switch (node.type) {
      case 'heading':
        return createElement(`h${Math.max(2, node.depth)}`, { key: i }, children)
      case 'paragraph':
        return <p key={i}>{children}</p>
      case 'text':
        return node.value
      case 'break':
        return <br key={i} />
      case 'thematicBreak':
        return <hr key={i} />
      case 'emphasis':
        return <em key={i}>{children}</em>
      case 'strong':
        return <strong key={i}>{children}</strong>
      case 'code':
        return (
          <pre key={i}>
            <code>{node.value}</code>
          </pre>
        )
      case 'inlineCode':
        return <code key={i}>{node.value}</code>
      case 'blockquote':
        return <blockquote key={i}>{children}</blockquote>
      case 'list':
        return node.ordered ? <ol key={i}>{children}</ol> : <ul key={i}>{children}</ul>
      case 'listItem':
        return <li key={i}>{children}</li>
      case 'link':
        return (
          <a key={i} href={localLink(lang, node.url) || undefined}>
            {children}
          </a>
        )
      case 'image':
        return <Photo key={i} src={safeURL(files.src(node.url))} alt={node.alt ?? ''} />
      default:
        return <Fragment key={i}>{children}</Fragment>
    }
  }
  return <div className="site-prose">{fromMarkdown(text).children.map(render)}</div>
}
