import { copy, entity, link, list, text } from './fields'

export const directory = [
  entity('resource-types', 'Directory', [copy('description'), link('icon', 'assets')]),
  entity('tags', 'Directory', [list('kinds')]),
  entity('price-models', 'Directory', [copy('description'), text('cycle', true)]),
  entity('licenses', 'Directory', [text('name'), copy('description'), text('url')]),
  entity('programming-languages', 'Directory', [text('url')]),
  entity('industries', 'Directory', [copy('description')]),
  entity('audiences', 'Directory', [copy('description')]),
  entity('organization-types', 'Directory', [copy('description')]),
  entity('media-types', 'Directory', [copy('description')]),
  entity('support-options', 'Directory', [copy('description')]),
  entity('organizations', 'Partners', [
    link('kind', 'organization-types'),
    link('logo', 'assets'),
    copy('description'),
    copy('content'),
    text('websiteUrl', true),
    text('storeUrl', true),
  ]),
  entity('people', 'Partners', [
    text('role', true),
    text('kind'),
    text('pictureUrl'),
    text('blogUrl'),
    link('organization', 'organizations'),
    copy('description'),
    list('reviews', true),
    { name: 'email', type: 'email', access: { read: ({ req }) => Boolean(req.user) } },
  ]),
]
