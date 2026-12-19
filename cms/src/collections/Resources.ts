import type { CollectionConfig } from 'payload'

import { anyone, authenticated } from '../access'
import { link, many, origin, pairs, seo, terms, text } from './fields'

export const Resources: CollectionConfig = {
  slug: 'resources',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'publishedAt'],
  },
  access: {
    read: anyone,
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  fields: [
    origin(),
    link('resourceType', 'resource-types'),
    { name: 'routeSlug', type: 'text', localized: true, index: true },
    text('imageUrl', true),
    text('downloadUrl', true),
    many('authors', 'people'),
    many('people', 'people'),
    many('customers', 'organizations'),
    many('features', 'features'),
    many('relatedResources', 'resources'),
    pairs('featureList', 'label', 'value'),
    pairs('actions', 'label', 'url'),
    { name: 'marketplaceContent', type: 'json', localized: true },
    ...terms(),
    ...seo(),
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
    },
    {
      name: 'title',
      type: 'text',
      required: true,
      localized: true,
    },
    {
      name: 'subTitle',
      type: 'textarea',
      localized: true,
    },
    {
      name: 'description',
      type: 'textarea',
      localized: true,
    },
    {
      name: 'content',
      type: 'textarea',
      localized: true,
    },
    {
      name: 'featureImage',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'tags',
      admin: { readOnly: true, description: 'Legacy labels. Edit Topics instead.' },
      type: 'array',
      localized: true,
      fields: [
        {
          name: 'name',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'products',
      type: 'relationship',
      relationTo: 'products',
      hasMany: true,
    },
    {
      name: 'services',
      type: 'relationship',
      relationTo: 'services',
      hasMany: true,
    },
    {
      name: 'publishedAt',
      type: 'date',
    },
  ],
}
