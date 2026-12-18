import { Catalogs } from './Catalogs'
import { directory } from './Directory'
import { Media } from './Media'
import { Products } from './Products'
import { publishing } from './Publishing'
import { Resources } from './Resources'
import { Reviews } from './Reviews'
import { Services } from './Services'
import { Users } from './Users'

export const collections = [
  Users,
  Media,
  Catalogs,
  Products,
  Services,
  Resources,
  ...directory,
  ...publishing,
  Reviews,
]

export const localization = {
  locales: [
    { label: 'English', code: 'en-US' },
    { label: '简体中文', code: 'zh-CN' },
  ],
  defaultLocale: 'en-US',
  fallback: true,
}
