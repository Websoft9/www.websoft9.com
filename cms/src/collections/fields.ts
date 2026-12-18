import type { CollectionConfig, CollectionSlug, Field } from 'payload'
import { anyone, authenticated } from '../access'

export const text = (name: string, localized = false, required = false): Field => ({
  name,
  type: 'text',
  localized,
  required,
})
export const copy = (name: string): Field => ({ name, type: 'textarea', localized: true })
export const list = (name: string, localized = false): Field => ({
  name,
  type: 'text',
  hasMany: true,
  localized,
})
export const link = (name: string, relationTo: CollectionSlug): Field => ({
  name,
  type: 'relationship',
  relationTo,
})
export const many = (name: string, relationTo: CollectionSlug): Field => ({
  name,
  type: 'relationship',
  relationTo,
  hasMany: true,
})
export const pairs = (name: string, left: string, right: string): Field => ({
  name,
  type: 'array',
  localized: true,
  fields: [text(left, false, true), { name: right, type: 'textarea' }],
})
export const origin = (): Field => ({
  name: 'contentfulId',
  type: 'text',
  unique: true,
  admin: { position: 'sidebar', readOnly: true },
})
export const seo = (): Field[] => [text('seoTitle', true), copy('seoDescription')]
export const terms = (): Field[] => [many('topics', 'tags'), list('keywords', true)]

export function entity(slug: CollectionSlug, group: string, fields: Field[]): CollectionConfig {
  return {
    slug,
    admin: { group, useAsTitle: 'title', defaultColumns: ['title', 'key'] },
    access: { read: anyone, create: authenticated, update: authenticated, delete: authenticated },
    fields: [
      origin(),
      { name: 'key', type: 'text', required: true, unique: true },
      text('title', true, true),
      ...fields,
    ],
  }
}
