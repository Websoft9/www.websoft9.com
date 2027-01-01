import '@fontsource-variable/inter'
import '@websoft9/styles/theme.css'
import { defaultLocale, localeFromRoute, routeCode } from '@/data/routes'
import './design.css'

export default async function Layout({
  params,
  children,
}: {
  params: Promise<{ lang: string }>
  children: React.ReactNode
}) {
  const { lang } = await params
  const locale = localeFromRoute(lang) ?? defaultLocale
  return (
    <html lang={routeCode(locale)} data-theme="light">
      <body data-w9="marketing">{children}</body>
    </html>
  )
}
