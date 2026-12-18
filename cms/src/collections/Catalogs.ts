import type { CollectionConfig } from 'payload'

import { anyone, authenticated } from '../access'
import { many, origin } from './fields'

export const Catalogs: CollectionConfig = {
  slug: 'catalogs',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'key', 'position'],
  },
  access: {
    read: anyone,
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  fields: [
    origin(),
    many('parents', 'catalogs'),
    many('resources', 'resources'),
    {
      name: 'recommendations',
      type: 'relationship',
      relationTo: 'products',
      hasMany: true,
      localized: true,
    },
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
      name: 'position',
      type: 'number',
      defaultValue: 0,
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
      name: 'parent',
      admin: { readOnly: true, description: 'Legacy parent. Edit Parents instead.' },
      type: 'relationship',
      relationTo: 'catalogs',
    },
    {
      name: 'products',
      admin: { readOnly: true, description: 'Legacy list. Manage membership on Products.' },
      type: 'relationship',
      relationTo: 'products',
      hasMany: true,
    },
  ],
}
