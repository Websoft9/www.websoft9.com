import type { CollectionConfig } from 'payload'

import { anyone, authenticated } from '../access'
import { link, list, many, origin, pairs, seo, terms, text } from './fields'

export const Products: CollectionConfig = {
  slug: 'products',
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
    { name: 'routeSlug', type: 'text', localized: true, index: true },
    link('logoAsset', 'assets'),
    ...seo(),
    ...terms(),
    many('pricingModels', 'price-models'),
    many('components', 'products'),
    many('solutions', 'resources'),
    many('industries', 'industries'),
    many('audiences', 'audiences'),
    many('programmingLanguages', 'programming-languages'),
    many('plans', 'catalogs'),
    link('license', 'licenses'),
    { name: 'licenseAdditional', type: 'textarea' },
    text('trademarkUrl'),
    list('operatingSystems'),
    list('supportedLanguages', true),
    list('useCases', true),
    list('highlights', true),
    pairs('faq', 'question', 'answer'),
    { name: 'marketplaceContent', type: 'json', localized: true },
    {
      name: 'distribution',
      type: 'array',
      fields: [text('edition', false, true), list('versions')],
    },
    { name: 'hasEnterprise', type: 'checkbox' },
    { name: 'production', type: 'checkbox' },
    { name: 'appStore', type: 'checkbox' },
    { name: 'vcpu', type: 'number', min: 0 },
    { name: 'memory', type: 'number', min: 0 },
    { name: 'storage', type: 'number', min: 0 },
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
      name: 'trademark',
      type: 'text',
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
      name: 'description',
      type: 'textarea',
      localized: true,
    },
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'screenshots',
      type: 'array',
      localized: true,
      fields: [
        {
          name: 'url',
          type: 'text',
          required: true,
        },
        {
          name: 'alt',
          type: 'text',
        },
      ],
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
    },
    {
      name: 'hot',
      type: 'number',
      defaultValue: 0,
    },
    {
      name: 'review',
      type: 'number',
      defaultValue: 0,
    },
    {
      name: 'catalogs',
      type: 'relationship',
      relationTo: 'catalogs',
      hasMany: true,
    },
    {
      name: 'relatedApps',
      type: 'relationship',
      relationTo: 'products',
      hasMany: true,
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
      name: 'priceModels',
      admin: { readOnly: true, description: 'Legacy labels. Edit Pricing Models instead.' },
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
      name: 'websiteUrl',
      type: 'text',
    },
    {
      name: 'githubUrl',
      type: 'text',
    },
  ],
}
