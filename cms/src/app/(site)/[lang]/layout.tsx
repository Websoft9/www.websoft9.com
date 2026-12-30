import '@fontsource-variable/inter'
import '@websoft9/styles/theme.css'
import { locales, type Locale } from '@/data/routes'
import './design.css'

export default async function Layout({
  params,
  children,
}: {
  params: Promise<{ lang: string }>
  children: React.ReactNode
}) {
  const { lang } = await params
  return (
    <html lang={locales.includes(lang as Locale) ? lang : 'zh-CN'} data-theme="light">
      <body data-w9="marketing">{children}</body>
    </html>
  )
}
