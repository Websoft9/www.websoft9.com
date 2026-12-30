import type { CollectionConfig } from 'payload'
import { anyone } from '../access'
import { copy, entity, link, list, many, pairs, seo, text } from './fields'

function legacy(...args: Parameters<typeof entity>): CollectionConfig {
  const base = entity(...args)
  return {
    ...base,
    access: {
      read: anyone,
      create: () => false,
      update: () => false,
      delete: () => false,
    },
    admin: {
      ...base.admin,
      description:
        'Historical Contentful page composition retained read-only for import compatibility. Public pages are code-owned.',
    },
  }
}

export const publishing = [
  // Historical media entries point at external, sometimes locale-specific URLs.
  // Uploaded binaries remain in the existing R2 media collection.
  entity('assets', 'Publishing', [
    text('url', true),
    { name: 'file', type: 'upload', relationTo: 'media', localized: true },
    text('alt', true),
    copy('description'),
    list('kinds'),
  ]),
  entity('features', 'Publishing', [
    list('kinds'),
    text('subtitle', true),
    copy('description'),
    text('icon'),
    text('imageUrl', true),
    pairs('links', 'label', 'url'),
  ]),
  legacy('sections', 'Publishing', [
    list('kinds'),
    copy('subtitle'),
    text('backgroundImage', true),
    text('mediaUrl', true),
    pairs('buttons', 'label', 'url'),
    pairs('links', 'label', 'url'),
    pairs('inputs', 'label', 'value'),
    {
      name: 'items',
      type: 'relationship',
      hasMany: true,
      relationTo: [
        'features',
        'organizations',
        'people',
        'resources',
        'sections',
        'products',
        'services',
      ],
    },
  ]),
  legacy('pages', 'Publishing', [
    copy('description'),
    many('sections', 'sections'),
    many('topics', 'tags'),
    ...seo(),
  ]),
  entity('menus', 'Publishing', [
    {
      name: 'placement',
      type: 'select',
      options: ['MainMenu', 'RightMenu', 'BottomMenu', 'FooterMenu'],
    },
    { name: 'position', type: 'number', defaultValue: 0 },
    text('url', true),
    copy('description'),
    link('icon', 'assets'),
    {
      name: 'items',
      type: 'relationship',
      hasMany: true,
      relationTo: [
        'menus',
        'catalogs',
        'features',
        'products',
        'resources',
        'services',
        'organizations',
        'pages',
      ],
    },
  ]),
]
