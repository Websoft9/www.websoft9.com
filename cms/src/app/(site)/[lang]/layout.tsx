import { locales, type Locale } from '@/data/routes'
import './site.css'

export default async function Layout({
  params,
  children,
}: {
  params: Promise<{ lang: string }>
  children: React.ReactNode
}) {
  const { lang } = await params
  return (
    <html lang={locales.includes(lang as Locale) ? lang : 'zh-CN'}>
      <body>{children}</body>
    </html>
  )
}
