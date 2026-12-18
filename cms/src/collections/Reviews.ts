import { APIError, type CollectionConfig, type CollectionSlug } from 'payload'
import { authenticated } from '../access'
import { directory } from './Directory'
import { publishing } from './Publishing'

export const Reviews: CollectionConfig = {
  slug: 'content-reviews',
  admin: {
    group: 'Editorial',
    useAsTitle: 'subject',
    defaultColumns: ['subject', 'kind', 'language', 'status', 'updatedAt'],
  },
  access: {
    read: authenticated,
    create: authenticated,
    update: authenticated,
    delete: authenticated,
  },
  fields: [
    { name: 'subject', type: 'text', required: true, unique: true },
    {
      name: 'document',
      type: 'relationship',
      required: true,
      relationTo: [
        'products',
        'services',
        'resources',
        'catalogs',
        ...directory.map((c) => c.slug),
        ...publishing.map((c) => c.slug),
      ] as CollectionSlug[],
    },
    {
      name: 'kind',
      type: 'select',
      required: true,
      options: [
        'translation',
        'conflict',
        'pricing',
        'classification',
        'publication',
        'duplicate-copy',
      ],
    },
    { name: 'language', type: 'select', options: ['en-US', 'zh-CN', 'shared'], required: true },
    { name: 'fieldName', type: 'text', required: true },
    { name: 'evidence', type: 'json', admin: { readOnly: true } },
    {
      name: 'proposal',
      type: 'textarea',
      admin: {
        description:
          'Review suggested wording against the linked document. Edit shared business data directly on that document.',
      },
    },
    {
      name: 'applyArticle',
      type: 'checkbox',
      virtual: true,
      admin: {
        description:
          'Apply this reviewed article body to the selected language on approval. This replaces the current body.',
        condition: (data) =>
          data.kind === 'translation' &&
          data.fieldName === 'content' &&
          data.document?.relationTo === 'resources',
      },
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'open',
      options: ['open', 'in-review', 'approved', 'rejected'],
    },
    { name: 'decision', type: 'textarea' },
    { name: 'reviewer', type: 'relationship', relationTo: 'users', admin: { readOnly: true } },
  ],
  hooks: {
    beforeValidate: [
      ({ data, originalDoc, req }) => {
        if (!data) return data
        const status = data.status ?? originalDoc?.status
        if (status === 'approved' || status === 'rejected') {
          if (!req.user || !(data.decision ?? originalDoc?.decision)?.trim())
            throw new APIError('A signed-in reviewer and a decision note are required.', 400)
          data.reviewer = req.user.id
        } else data.reviewer = null
        return data
      },
    ],
    beforeChange: [
      async ({ data, originalDoc, req }) => {
        if (!data.applyArticle) return data
        const review = { ...originalDoc, ...data }
        if (
          !req.user ||
          review.status !== 'approved' ||
          review.kind !== 'translation' ||
          review.fieldName !== 'content' ||
          review.document?.relationTo !== 'resources' ||
          !['en-US', 'zh-CN'].includes(review.language) ||
          !review.proposal?.trim()
        )
          throw new APIError(
            'Only approved article translations with a proposal can be applied.',
            400,
          )
        const target = review.document.value
        await req.payload.update({
          collection: 'resources',
          id: typeof target === 'object' ? target.id : target,
          locale: review.language,
          req,
          overrideAccess: false,
          data: { content: review.proposal },
        })
        return data
      },
    ],
  },
}
