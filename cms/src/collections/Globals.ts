import type { Field, GlobalConfig } from 'payload'
import { anyone, authenticated } from '../access'
import { copy, many, text } from './fields'

const access = { read: anyone, update: authenticated }

const plainText = (name: string, required = false): Field => ({
  name,
  type: 'text',
  required,
})

const plainCopy = (name: string): Field => ({ name, type: 'textarea' })

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site Settings',
  admin: { group: 'Globals' },
  access,
  fields: [
    text('siteName', true, true),
    text('tagline', true),
    copy('description'),
    text('defaultSeoTitle', true),
    copy('defaultSeoDescription'),
    {
      name: 'announcement',
      type: 'group',
      admin: {
        description: 'Site-wide announcement bar above the header.',
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          defaultValue: true,
          admin: { description: 'Show the announcement bar.' },
        },
        text('label', true),
        copy('message'),
        text('linkLabel', true),
        text('linkUrl', true),
      ],
    },
  ],
}

export const Homepage: GlobalConfig = {
  slug: 'homepage',
  label: 'Homepage',
  admin: { group: 'Globals' },
  access,
  fields: [
    {
      name: 'hero',
      type: 'group',
      fields: [
        text('eyebrow', true),
        text('title', true, true),
        copy('description'),
        text('primaryLabel', true),
        text('primaryUrl', true),
        text('secondaryLabel', true),
        text('secondaryUrl', true),
      ],
    },
    text('capabilitiesTitle', true),
    copy('capabilitiesDescription'),
    {
      name: 'capabilities',
      type: 'array',
      localized: true,
      fields: [plainText('title', true), plainCopy('description')],
    },
    text('featuredTitle', true),
    copy('featuredDescription'),
    many('featuredProducts', 'products'),
    text('servicesTitle', true),
    copy('servicesDescription'),
    text('resourcesTitle', true),
    copy('resourcesDescription'),
    {
      name: 'cta',
      type: 'group',
      fields: [
        text('title', true, true),
        copy('description'),
        text('label', true),
        text('url', true),
      ],
    },
  ],
}

export const globals = [SiteSettings, Homepage]
