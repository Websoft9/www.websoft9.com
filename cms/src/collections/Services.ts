import type { CollectionConfig } from 'payload'

import { anyone, authenticated } from '../access'
import { copy, list, many, origin, pairs, seo, terms, text } from './fields'

export const Services: CollectionConfig = {
  slug: 'services',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'key', 'featured'],
  },
  access: {
    read: anyone,
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  fields: [
    origin(),
    many('catalogs', 'catalogs'),
    many('customerTypes', 'organization-types'),
    many('audiences', 'audiences'),
    many('pricingModels', 'price-models'),
    many('relatedServices', 'services'),
    many('cases', 'resources'),
    text('imageUrl', true),
    list('images', true),
    pairs('tasks', 'label', 'value'),
    pairs('values', 'label', 'value'),
    copy('buyRemark'),
    {
      name: 'offers',
      type: 'array',
      fields: [
        text('market', false, true),
        { name: 'currency', type: 'text', minLength: 3, maxLength: 3, required: true },
        { name: 'amount', type: 'number', min: 0, required: true },
      ],
    },
    { name: 'hot', type: 'number' },
    { name: 'review', type: 'number' },
    ...terms(),
    ...seo(),
    {
      name: 'key',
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
      name: 'summary',
      type: 'textarea',
      localized: true,
    },
    {
      name: 'overview',
      type: 'textarea',
      localized: true,
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
    },
    {
      name: 'featureImage',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'products',
      type: 'relationship',
      relationTo: 'products',
      hasMany: true,
    },
    {
      name: 'resources',
      type: 'relationship',
      relationTo: 'resources',
      hasMany: true,
    },
  ],
}
